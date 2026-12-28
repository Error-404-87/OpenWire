import io
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import sync_news


class DispatchesCoverage(unittest.TestCase):
    def test_all_new_topics_are_scheduled_and_have_named_publishers(self):
        for topic in ('top','us','addison','vermont','horror','history'):
            self.assertIn(topic, sync_news.TOPICS)
            self.assertTrue(sync_news.SECONDARY_FEEDS[topic])
        self.assertNotIn('cnbc.com', [f['domain'] for f in sync_news.SECONDARY_FEEDS['top']])
        self.assertTrue(any(f['domain']=='addisonindependent.com' for f in sync_news.SECONDARY_FEEDS['addison']))

    def test_search_fallback_keeps_configured_origin_and_real_publisher_domain(self):
        xml=b'''<rss><channel><item><title>Local event - Addison Independent</title>
          <link>https://news.google.com/rss/articles/g1</link><source url="https://www.addisonindependent.com">Addison Independent</source></item>
          <item><title>Foreign result - another paper</title><link>https://news.google.com/rss/articles/g2</link><source url="https://other.example">Other</source></item>
        </channel></rss>'''
        cfg={'id':'test_addison','name':'Addison Independent','domain':'addisonindependent.com',
             'url':'https://www.addisonindependent.com/feed/',
             'fallbackUrl':'https://news.google.com/rss/search?q=site%3Aaddisonindependent.com',
             'delivery':'publisher-rss','limit':8}
        with patch.object(sync_news.urllib.request,'urlopen',side_effect=[OSError('publisher unavailable'),io.BytesIO(xml)]),patch.object(sync_news,'SKIP_PAGE_IMAGES',True),patch.object(sync_news,'extract_page_metadata') as crawl:
            articles,delivery,error=sync_news.process_configured_feed(cfg,'addison')
        self.assertEqual(len(articles),1)
        self.assertEqual(delivery,'google-news-search')
        self.assertIn('publisher unavailable',error)
        self.assertEqual(articles[0]['domain'],'addisonindependent.com')
        self.assertEqual(articles[0]['title'],'Local event')
        self.assertEqual(articles[0]['feedUrl'],cfg['url'])
        self.assertEqual(articles[0]['resolvedFeedUrl'],cfg['fallbackUrl'])
        crawl.assert_not_called()

    def test_successful_cross_topic_feed_restores_same_source_without_new_fetch(self):
        cfg={'id':'publisher','name':'Publisher','domain':'publisher.example','url':'https://publisher.example/rss','limit':8}
        stamp='2026-12-28T15:00:00+00:00'
        source={'title':'Publisher story','originalUrl':'https://publisher.example/story','domain':'publisher.example','feedUrl':cfg['url'],'fetchedAt':stamp,'delivery':'publisher-rss'}
        top={'title':'Top story','originalUrl':'https://news.example/top','domain':'news.example','fetchedAt':stamp,'feedStatus':{'sources':[{'name':'Publisher','url':cfg['url'],'status':'unavailable','count':0}]}}
        results={'top':[top],'us':[source]}
        with patch.object(sync_news,'SECONDARY_FEEDS',{'top':[cfg],'us':[cfg]}),patch.object(sync_news,'write_json_atomic'):
            sync_news.recover_cross_topic_sources(results)
        self.assertTrue(any(a['originalUrl']==source['originalUrl'] and a['fetchedAt']==stamp for a in results['top']))
        status=results['top'][0]['feedStatus']['sources'][0]
        self.assertEqual(status['status'],'published')
        self.assertTrue(status['sharedFromTopic'])

    def test_saved_edition_keeps_older_topic_timestamp_even_if_another_refreshes(self):
        cwd=os.getcwd()
        with tempfile.TemporaryDirectory() as root:
            try:
                os.chdir(root);Path('data').mkdir()
                older='2026-12-24T11:00:00+00:00';fresh='2026-12-28T15:00:00+00:00'
                Path('data/dispatches-edition.json').write_text(json.dumps({'checkedAt':older,'topics':{'ADDISON':[{'title':'Retained local story'}]}}))
                Path('data/news_top.json').write_text(json.dumps([{'title':'Fresh headline','originalUrl':'https://news.example/story','fetchedAt':fresh,'source':'News'}]))
                sync_news.write_dispatches_edition()
                edition=json.loads(Path('data/dispatches-edition.json').read_text())
                self.assertEqual(edition['checkedAtByTopic']['TOP'],fresh)
                self.assertEqual(edition['checkedAtByTopic']['ADDISON'],older)
                self.assertEqual(edition['topics']['ADDISON'][0]['title'],'Retained local story')
            finally:
                os.chdir(cwd)

if __name__=='__main__': unittest.main()
