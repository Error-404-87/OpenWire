// Shared catalog: JSON below is also read by sync_news.py and the RSS audit tool.
export const FEED_CATALOG = [
  {
    "id": "cbc_top",
    "name": "CBC News",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-topstories",
    "topics": [
      "TOP",
      "LATEST"
    ],
    "maxArticles": 10,
    "enabled": false,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "global_top",
    "name": "Global News",
    "domain": "globalnews.ca",
    "url": "https://globalnews.ca/feed/",
    "topics": [
      "TOP",
      "LATEST"
    ],
    "maxArticles": 8,
    "enabled": false,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "nyt_top",
    "name": "New York Times",
    "domain": "nytimes.com",
    "url": "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml",
    "topics": [
      "TOP",
      "LATEST",
      "US"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Anytimes.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "bbc_top",
    "name": "BBC News",
    "domain": "bbc.co.uk",
    "url": "https://feeds.bbci.co.uk/news/rss.xml",
    "topics": [
      "TOP",
      "LATEST"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Abbc.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "cnbc_top",
    "name": "CNBC",
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html",
    "topics": [
      "BUSINESS",
      "FINANCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "fox_top",
    "name": "Fox News",
    "domain": "foxnews.com",
    "url": "https://feeds.foxnews.com/foxnews/latest",
    "topics": [
      "TOP",
      "LATEST",
      "US"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "http://feeds.foxnews.com/foxnews/latest"
    ]
  },
  {
    "id": "politico_playbook",
    "name": "Politico",
    "domain": "politico.com",
    "url": "https://rss.politico.com/playbook.xml",
    "topics": [
      "TOP",
      "US"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "abc_top",
    "name": "ABC News",
    "domain": "abcnews.go.com",
    "url": "https://abcnews.go.com/abcnews/topstories",
    "topics": [
      "TOP",
      "LATEST",
      "US"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Aabcnews.go.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "aljazeera_top",
    "name": "Al Jazeera",
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/xml/rss/all.xml",
    "topics": [
      "TOP",
      "LATEST",
      "WORLD"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "japan_times_top",
    "name": "The Japan Times",
    "domain": "japantimes.co.jp",
    "url": "https://www.japantimes.co.jp/feed/",
    "topics": [
      "TOP",
      "LATEST",
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "scmp_asia",
    "name": "South China Morning Post (Asia)",
    "domain": "scmp.com",
    "url": "https://www.scmp.com/rss/3/feed",
    "topics": [
      "TOP",
      "LATEST",
      "WORLD"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "cna_top",
    "name": "CNA",
    "domain": "channelnewsasia.com",
    "url": "https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml",
    "topics": [
      "TOP",
      "LATEST"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "dw_top",
    "name": "Deutsche Welle",
    "domain": "dw.com",
    "url": "https://rss.dw.com/xml/rss-en-all",
    "topics": [
      "TOP",
      "LATEST",
      "WORLD"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "france24_top",
    "name": "France 24",
    "domain": "france24.com",
    "url": "https://www.france24.com/en/rss",
    "topics": [
      "TOP",
      "LATEST",
      "WORLD"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "lemonde_world",
    "name": "Le Monde (International)",
    "domain": "lemonde.fr",
    "url": "https://www.lemonde.fr/en/international/rss_full.xml",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "lemonde_europe",
    "name": "Le Monde (Europe)",
    "domain": "lemonde.fr",
    "url": "https://www.lemonde.fr/en/europe/rss_full.xml",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "cbc_canada",
    "name": "CBC Canada",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-canada",
    "topics": [
      "CANADA"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "global_canada",
    "name": "Global News Canada",
    "domain": "globalnews.ca",
    "url": "https://globalnews.ca/feed/",
    "topics": [
      "CANADA"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "cbc_bc",
    "name": "CBC British Columbia",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-canada-britishcolumbia",
    "topics": [
      "VANCOUVER",
      "BC"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "global_bc",
    "name": "Global News BC",
    "domain": "globalnews.ca",
    "url": "https://globalnews.ca/bc/feed/",
    "topics": [
      "VANCOUVER",
      "BC"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "bbc_world",
    "name": "BBC World",
    "domain": "bbc.co.uk",
    "url": "https://feeds.bbci.co.uk/news/world/rss.xml",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "http://feeds.bbci.co.uk/news/world/rss.xml"
    ]
  },
  {
    "id": "guardian_world",
    "name": "The Guardian World",
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/rss",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Atheguardian.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "nyt_world",
    "name": "New York Times World",
    "domain": "nytimes.com",
    "url": "https://rss.nytimes.com/services/xml/rss/nyt/World.xml",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "cnbc_world",
    "name": "CNBC International",
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/id/100727362/device/rss/rss.html",
    "topics": [
      "BUSINESS",
      "FINANCE"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "cbc_world",
    "name": "CBC World",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-world",
    "topics": [
      "CANADA"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "abc_world",
    "name": "ABC World News",
    "domain": "abcnews.go.com",
    "url": "https://abcnews.go.com/abcnews/internationalheadlines",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "investing_all",
    "name": "Investing.com",
    "domain": "investing.com",
    "url": "https://www.investing.com/rss/news.rss",
    "topics": [
      "BUSINESS"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "Business",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "cnbc_business",
    "name": "CNBC",
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html",
    "topics": [
      "BUSINESS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Business",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "bbc_business",
    "name": "BBC Business",
    "domain": "bbc.co.uk",
    "url": "https://feeds.bbci.co.uk/news/business/rss.xml",
    "topics": [
      "BUSINESS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Business",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "cbc_business",
    "name": "CBC Business",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-business",
    "topics": [
      "BUSINESS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Business",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "ars_technica",
    "name": "Ars Technica",
    "domain": "arstechnica.com",
    "url": "https://feeds.arstechnica.com/arstechnica/index",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "http://feeds.arstechnica.com/arstechnica/index"
    ]
  },
  {
    "id": "the_verge",
    "name": "The Verge",
    "domain": "theverge.com",
    "url": "https://www.theverge.com/rss/index.xml",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "gizmodo",
    "name": "Gizmodo",
    "domain": "gizmodo.com",
    "url": "https://gizmodo.com/rss",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "hacker_news",
    "name": "Hacker News",
    "domain": "ycombinator.com",
    "url": "https://news.ycombinator.com/rss",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "aggregator",
    "delivery": "publisher-rss"
  },
  {
    "id": "slashdot",
    "name": "Slashdot",
    "domain": "slashdot.org",
    "url": "https://rss.slashdot.org/Slashdot/slashdotMain",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "http://rss.slashdot.org/Slashdot/slashdotMain"
    ]
  },
  {
    "id": "bbc_tech",
    "name": "BBC Technology",
    "domain": "bbc.co.uk",
    "url": "https://feeds.bbci.co.uk/news/technology/rss.xml",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "cbc_tech",
    "name": "CBC Tech",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-technology",
    "topics": [
      "CANADA"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "bbc_science",
    "name": "BBC Science",
    "domain": "bbc.co.uk",
    "url": "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "Science",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "ars_science",
    "name": "Ars Technica Science",
    "domain": "arstechnica.com",
    "url": "https://feeds.arstechnica.com/arstechnica/science",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Science",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "bbc_entertainment",
    "name": "BBC Entertainment",
    "domain": "bbc.co.uk",
    "url": "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Entertainment",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "abc_entertainment",
    "name": "ABC Entertainment",
    "domain": "abcnews.go.com",
    "url": "https://abcnews.go.com/abcnews/entertainmentheadlines",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Entertainment",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "cbc_sports",
    "name": "CBC Sports",
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/cmlink/rss-sports",
    "topics": [
      "SPORTS"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "Sports",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "abc_sports",
    "name": "ABC Sports",
    "domain": "abcnews.go.com",
    "url": "https://abcnews.go.com/abcnews/sportsheadlines",
    "topics": [
      "SPORTS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Sports",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "npr_news",
    "name": "NPR News",
    "domain": "npr.org",
    "url": "https://feeds.npr.org/1001/rss.xml",
    "category": "News",
    "kind": "publisher",
    "topics": [
      "TOP",
      "LATEST",
      "WORLD",
      "US"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Anpr.org%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "pbs_news",
    "name": "PBS News",
    "domain": "pbs.org",
    "url": "https://www.pbs.org/newshour/feeds/rss/headlines",
    "category": "News",
    "kind": "publisher",
    "topics": [
      "TOP",
      "US",
      "LATEST"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Apbs.org%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "npr_politics",
    "name": "NPR Politics",
    "domain": "npr.org",
    "url": "https://feeds.npr.org/1014/rss.xml",
    "category": "Politics",
    "kind": "publisher",
    "topics": [
      "POLITICS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "pbs_politics",
    "name": "PBS Politics",
    "domain": "pbs.org",
    "url": "https://www.pbs.org/newshour/feeds/rss/politics",
    "category": "Politics",
    "kind": "publisher",
    "topics": [
      "POLITICS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "guardian_politics",
    "name": "The Guardian Politics",
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/politics/rss",
    "category": "Politics",
    "kind": "publisher",
    "topics": [
      "POLITICS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "nyt_politics",
    "name": "New York Times Politics",
    "domain": "nytimes.com",
    "url": "https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml",
    "category": "Politics",
    "kind": "publisher",
    "topics": [
      "POLITICS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "fortune_business",
    "name": "Fortune",
    "domain": "fortune.com",
    "url": "https://fortune.com/feed/",
    "category": "Business",
    "kind": "publisher",
    "topics": [
      "BUSINESS",
      "FINANCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "ft_news",
    "name": "Financial Times",
    "domain": "ft.com",
    "url": "https://www.ft.com/news-feed?format=rss",
    "category": "Finance",
    "kind": "publisher",
    "topics": [
      "BUSINESS",
      "FINANCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "wsj_markets",
    "name": "Wall Street Journal Markets",
    "domain": "wsj.com",
    "url": "https://feeds.content.dowjones.io/public/rss/RSSMarketsMain",
    "category": "Finance",
    "kind": "publisher",
    "topics": [
      "FINANCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "marketwatch_top",
    "name": "MarketWatch",
    "domain": "marketwatch.com",
    "url": "https://feeds.marketwatch.com/marketwatch/topstories",
    "category": "Finance",
    "kind": "publisher",
    "topics": [
      "FINANCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "bloomberg_markets",
    "name": "Bloomberg Markets",
    "domain": "bloomberg.com",
    "url": "https://feeds.bloomberg.com/markets/news.rss",
    "category": "Finance",
    "kind": "publisher",
    "topics": [
      "BUSINESS",
      "FINANCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "wired_tech",
    "name": "WIRED",
    "domain": "wired.com",
    "url": "https://www.wired.com/feed/rss",
    "category": "Technology",
    "kind": "publisher",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "wired_science",
    "name": "WIRED Science",
    "domain": "wired.com",
    "url": "https://www.wired.com/feed/category/science/latest/rss",
    "category": "Science",
    "kind": "publisher",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "techcrunch",
    "name": "TechCrunch",
    "domain": "techcrunch.com",
    "url": "https://techcrunch.com/feed/",
    "category": "Technology",
    "kind": "publisher",
    "topics": [
      "TECHNOLOGY",
      "BUSINESS"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "ieee_spectrum",
    "name": "IEEE Spectrum",
    "domain": "spectrum.ieee.org",
    "url": "https://spectrum.ieee.org/feeds/feed.rss",
    "category": "Technology",
    "kind": "publisher",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "science_news",
    "name": "Science News",
    "domain": "sciencenews.org",
    "url": "https://www.sciencenews.org/feed",
    "category": "Science",
    "kind": "publisher",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "scientific_american",
    "name": "Scientific American",
    "domain": "scientificamerican.com",
    "url": "https://www.scientificamerican.com/platform/syndication/rss/",
    "category": "Science",
    "kind": "publisher",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "phys_org",
    "name": "Phys.org",
    "domain": "phys.org",
    "url": "https://phys.org/rss-feed/",
    "category": "Science",
    "kind": "publisher",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "nature_news",
    "name": "Nature (News & Research)",
    "domain": "nature.com",
    "url": "https://www.nature.com/nature.rss",
    "category": "Science",
    "kind": "publisher",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "guardian_lifestyle",
    "name": "The Guardian Life & Style",
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/lifeandstyle/rss",
    "category": "Lifestyle",
    "kind": "publisher",
    "topics": [
      "LIFESTYLE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "architectural_digest",
    "name": "Architectural Digest",
    "domain": "architecturaldigest.com",
    "url": "https://www.architecturaldigest.com/feed/rss",
    "category": "Lifestyle",
    "kind": "publisher",
    "topics": [
      "LIFESTYLE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "vogue",
    "name": "Vogue",
    "domain": "vogue.com",
    "url": "https://www.vogue.com/feed/rss",
    "category": "Lifestyle",
    "kind": "publisher",
    "topics": [
      "LIFESTYLE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "variety",
    "name": "Variety",
    "domain": "variety.com",
    "url": "https://variety.com/feed/",
    "category": "Entertainment",
    "kind": "publisher",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "access": "Some articles may require a subscription",
    "delivery": "publisher-rss"
  },
  {
    "id": "hollywood_reporter",
    "name": "The Hollywood Reporter",
    "domain": "hollywoodreporter.com",
    "url": "https://www.hollywoodreporter.com/feed/",
    "category": "Entertainment",
    "kind": "publisher",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "deadline",
    "name": "Deadline",
    "domain": "deadline.com",
    "url": "https://deadline.com/feed/rss",
    "category": "Entertainment",
    "kind": "publisher",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "npr_culture",
    "name": "NPR Culture",
    "domain": "npr.org",
    "url": "https://feeds.npr.org/1008/rss.xml",
    "category": "Entertainment",
    "kind": "publisher",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "guardian_culture",
    "name": "The Guardian Culture",
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/culture/rss",
    "category": "Entertainment",
    "kind": "publisher",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "cna_world",
    "name": "CNA World",
    "domain": "channelnewsasia.com",
    "url": "https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=6311",
    "category": "News",
    "kind": "publisher",
    "topics": [
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "delivery": "publisher-rss"
  },
  {
    "id": "dispatch_addison",
    "name": "Addison Independent",
    "domain": "addisonindependent.com",
    "url": "https://www.addisonindependent.com/feed/",
    "topics": [
      "ADDISON",
      "VERMONT"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "Vermont",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Aaddisonindependent.com+when%3A30d+-classified+-subscription&hl=en-US&gl=US&ceid=US%3Aen"
    ],
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Aaddisonindependent.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_vtdigger",
    "name": "VTDigger",
    "domain": "vtdigger.org",
    "url": "https://vtdigger.org/feed/",
    "topics": [
      "VERMONT"
    ],
    "maxArticles": 10,
    "enabled": true,
    "category": "Vermont",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Avtdigger.org%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_vtpublic",
    "name": "Vermont Public",
    "domain": "vermontpublic.org",
    "url": "https://news.google.com/rss/search?q=site%3Avermontpublic.org%20when%3A30d&hl=en-US&gl=US&ceid=US:en",
    "topics": [
      "VERMONT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Vermont",
    "kind": "aggregator",
    "delivery": "google-news-search",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Avermontpublic.org&hl=en-US&gl=US&ceid=US%3Aen"
    ]
  },
  {
    "id": "dispatch_sevendays",
    "name": "Seven Days",
    "domain": "sevendaysvt.com",
    "url": "https://www.sevendaysvt.com/vermont/Rss.xml",
    "topics": [
      "VERMONT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Vermont",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Asevendaysvt.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_wcax",
    "name": "WCAX",
    "domain": "wcax.com",
    "url": "https://www.wcax.com/arc/outboundfeeds/rss/?outputType=xml",
    "topics": [
      "VERMONT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Vermont",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Awcax.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_nbc5",
    "name": "NBC5 Vermont",
    "domain": "mynbc5.com",
    "url": "https://www.mynbc5.com/topstories-rss",
    "topics": [
      "VERMONT"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Vermont",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Amynbc5.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_bfp",
    "name": "Burlington Free Press",
    "domain": "burlingtonfreepress.com",
    "url": "https://news.google.com/rss/search?q=site%3Aburlingtonfreepress.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "VERMONT"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Vermont",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_middlebury",
    "name": "Middlebury Campus",
    "domain": "middleburycampus.com",
    "url": "https://news.google.com/rss/search?q=site%3Amiddleburycampus.com+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "ADDISON"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Vermont",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_fangoria",
    "name": "Fangoria",
    "domain": "fangoria.com",
    "url": "https://www.fangoria.com/feed/",
    "topics": [
      "HORROR"
    ],
    "maxArticles": 9,
    "enabled": true,
    "category": "Horror",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Afangoria.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_ruemorgue",
    "name": "Rue Morgue",
    "domain": "rue-morgue.com",
    "url": "https://rue-morgue.com/feed/",
    "topics": [
      "HORROR"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Horror",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Arue-morgue.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_bloody",
    "name": "Bloody Disgusting",
    "domain": "bloody-disgusting.com",
    "url": "https://news.google.com/rss/search?q=site%3Abloody-disgusting.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "HORROR"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Horror",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_dread",
    "name": "Dread Central",
    "domain": "dreadcentral.com",
    "url": "https://news.google.com/rss/search?q=site%3Adreadcentral.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "HORROR"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Horror",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_shudder",
    "name": "Shudder",
    "domain": "shudder.com",
    "url": "https://news.google.com/rss/search?q=site%3Ashudder.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "HORROR"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Horror",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_androidauthority",
    "name": "Android Authority",
    "domain": "androidauthority.com",
    "url": "https://www.androidauthority.com/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "dispatch_selfhst",
    "name": "selfh.st",
    "domain": "selfh.st",
    "url": "https://selfh.st/rss/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "dispatch_hackaday",
    "name": "Hackaday",
    "domain": "hackaday.com",
    "url": "https://hackaday.com/blog/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss"
  },
  {
    "id": "dispatch_androidpolice",
    "name": "Android Police",
    "domain": "androidpolice.com",
    "url": "https://www.androidpolice.com/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Aandroidpolice.com&hl=en-US&gl=US&ceid=US%3Aen"
    ],
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Aandroidpolice.com&hl=en-US&gl=US&ceid=US%3Aen"
  },
  {
    "id": "dispatch_sammyfans",
    "name": "SammyFans",
    "domain": "sammyfans.com",
    "url": "https://news.google.com/rss/search?q=site%3Asammyfans.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_xda",
    "name": "XDA Developers",
    "domain": "xda-developers.com",
    "url": "https://news.google.com/rss/search?q=site%3Axda-developers.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_github",
    "name": "GitHub Blog",
    "domain": "github.blog",
    "url": "https://github.blog/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Technology",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Agithub.blog&hl=en-US&gl=US&ceid=US%3Aen"
    ],
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Agithub.blog&hl=en-US&gl=US&ceid=US%3Aen"
  },
  {
    "id": "dispatch_collider",
    "name": "Collider",
    "domain": "collider.com",
    "url": "https://collider.com/feed/",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Entertainment",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Acollider.com&hl=en-US&gl=US&ceid=US%3Aen"
    ],
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Acollider.com&hl=en-US&gl=US&ceid=US%3Aen"
  },
  {
    "id": "dispatch_polygon",
    "name": "Polygon",
    "domain": "polygon.com",
    "url": "https://news.google.com/rss/search?q=site%3Apolygon.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "ENTERTAINMENT",
      "TECHNOLOGY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Entertainment",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_tvinsider",
    "name": "TV Insider",
    "domain": "tvinsider.com",
    "url": "https://www.tvinsider.com/feed/",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "Entertainment",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Atvinsider.com&hl=en-US&gl=US&ceid=US%3Aen"
    ],
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Atvinsider.com&hl=en-US&gl=US&ceid=US%3Aen"
  },
  {
    "id": "dispatch_theweek",
    "name": "The Week",
    "domain": "theweek.com",
    "url": "https://theweek.com/rss",
    "topics": [
      "TOP",
      "US",
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "aggregator",
    "delivery": "publisher-rss",
    "legacyUrls": [
      "https://news.google.com/rss/search?q=site%3Atheweek.com&hl=en-US&gl=US&ceid=US%3Aen"
    ],
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Atheweek.com&hl=en-US&gl=US&ceid=US%3Aen"
  },
  {
    "id": "dispatch_reuters",
    "name": "Reuters",
    "domain": "reuters.com",
    "url": "https://news.google.com/rss/search?q=site%3Areuters.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "TOP",
      "US",
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_ap",
    "name": "Associated Press",
    "domain": "apnews.com",
    "url": "https://news.google.com/rss/search?q=site%3Aapnews.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "TOP",
      "US",
      "WORLD"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_usatoday",
    "name": "USA Today",
    "domain": "usatoday.com",
    "url": "https://news.google.com/rss/search?q=site%3Ausatoday.com&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "TOP",
      "US"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "News",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_nbc",
    "name": "NBC News",
    "domain": "nbcnews.com",
    "url": "https://feeds.nbcnews.com/nbcnews/public/news",
    "topics": [
      "US",
      "TOP"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Anbcnews.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_guardian_us",
    "name": "The Guardian U.S.",
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/us-news/rss",
    "topics": [
      "TOP",
      "US"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Atheguardian.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_mentalfloss",
    "name": "Mental Floss",
    "domain": "mentalfloss.com",
    "url": "https://www.mentalfloss.com/feed",
    "topics": [
      "HISTORY",
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "History",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Amentalfloss.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_smithsonian",
    "name": "Smithsonian History",
    "domain": "smithsonianmag.com",
    "url": "https://www.smithsonianmag.com/rss/history/",
    "topics": [
      "HISTORY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "History",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Asmithsonianmag.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_rumorguard",
    "name": "RumorGuard",
    "domain": "rumorguard.org",
    "url": "https://news.google.com/rss/search?q=site%3Arumorguard.org+when%3A90d&hl=en-US&gl=US&ceid=US%3Aen",
    "topics": [
      "TOP",
      "HISTORY"
    ],
    "maxArticles": 7,
    "enabled": true,
    "category": "History",
    "kind": "aggregator",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_cbs",
    "name": "CBS News",
    "domain": "cbsnews.com",
    "url": "https://www.cbsnews.com/latest/rss/main",
    "topics": [
      "TOP",
      "US",
      "LATEST"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Acbsnews.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_propublica",
    "name": "ProPublica",
    "domain": "propublica.org",
    "url": "https://www.propublica.org/feeds/propublica/main",
    "topics": [
      "TOP",
      "US"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "News",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Apropublica.org%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_indiewire",
    "name": "IndieWire",
    "domain": "indiewire.com",
    "url": "https://www.indiewire.com/feed/",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Film & TV",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Aindiewire.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_digitalbits",
    "name": "The Digital Bits",
    "domain": "thedigitalbits.com",
    "url": "https://news.google.com/rss/search?q=site%3Athedigitalbits.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en",
    "topics": [
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Film & TV",
    "kind": "publisher",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_9to5google",
    "name": "9to5Google",
    "domain": "9to5google.com",
    "url": "https://9to5google.com/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3A9to5google.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_register",
    "name": "The Register",
    "domain": "theregister.com",
    "url": "https://news.google.com/rss/search?q=site%3Atheregister.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_servethehome",
    "name": "ServeTheHome",
    "domain": "servethehome.com",
    "url": "https://www.servethehome.com/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Aservethehome.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_jeffgeerling",
    "name": "Jeff Geerling",
    "domain": "jeffgeerling.com",
    "url": "https://news.google.com/rss/search?q=site%3Ajeffgeerling.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_timeextension",
    "name": "Time Extension",
    "domain": "timeextension.com",
    "url": "https://news.google.com/rss/search?q=site%3Atimeextension.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en",
    "topics": [
      "TECHNOLOGY",
      "ENTERTAINMENT"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "google-news-search"
  },
  {
    "id": "dispatch_liliputing",
    "name": "Liliputing",
    "domain": "liliputing.com",
    "url": "https://liliputing.com/feed/",
    "topics": [
      "TECHNOLOGY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Technology",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Aliliputing.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_publicdomainreview",
    "name": "Public Domain Review",
    "domain": "publicdomainreview.org",
    "url": "https://publicdomainreview.org/rss.xml",
    "topics": [
      "HISTORY"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "History & Curiosities",
    "kind": "publisher",
    "delivery": "publisher-rss",
    "fallbackUrl": "https://news.google.com/rss/search?q=site%3Apublicdomainreview.org%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
  },
  {
    "id": "dispatch_nasa",
    "name": "NASA",
    "domain": "nasa.gov",
    "url": "https://news.google.com/rss/search?q=site%3Anasa.gov%20when%3A30d&hl=en-US&gl=US&ceid=US:en",
    "topics": [
      "SCIENCE"
    ],
    "maxArticles": 8,
    "enabled": true,
    "category": "Science",
    "kind": "publisher",
    "delivery": "google-news-search"
  }
];
