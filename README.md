<div align="center">

<img src="icons/icon-192.png" width="112" height="112" alt="The Dispatches gold broadcast-signal emblem">

# The Dispatches

**News, culture & technology. A cinematic reader for the everyday curious.**

[**Open the live app →**](https://error-404-87.github.io/OpenWire/)

`Mobile-first` · `Installable PWA` · `Open source` · `AGPL-3.0`

</div>

---

## A newspaper with a cinematic eye

The Dispatches is a customized fork of [AnsonLai/OpenWire](https://github.com/AnsonLai/OpenWire). It pairs OpenWire's RSS reader with an editorial, dark navy and gold visual identity, large photographic headlines, a responsive mosaic and a compact masthead designed for phones as well as desktop browsers.

### What makes this edition different

| Feature | Experience |
| --- | --- |
| **The masthead** | Swipeable publisher logos, date and latest refresh information, and local weather at a glance. |
| **A curated edition** | U.S. and world news, Addison County and Vermont, horror, film and TV, technology, history and science. |
| **Your reading preferences** | Customize topics, sources, and the order of publisher logos. Preferences are stored on your device. |
| **Cinematic layout** | Larger feature stories, compact secondary headlines, and a responsive photo-rich display. |
| **Take it with you** | Install it as a web app on a compatible Android, iOS or desktop browser. No separate app-store download is needed. |

The original RSS engine and its underlying behavior remain the foundation. Individual publishers may require a subscription for their full article.

## Get started

**On your phone:** visit [The Dispatches](https://error-404-87.github.io/OpenWire/) and choose **Install app** or **Add to Home screen** from your browser's menu, if supported.

**On your computer:** open the same link in your browser. You can use the website directly or install it as a progressive web app (PWA) in browsers that support installation.

The new gold broadcast-signal emblem is included in the standard, maskable Android, and browser favicon formats.

## For contributors

Run the web app locally from the repository root:

```sh
python -m http.server 8080
```

Visit `http://localhost:8080`. Run the tests and build the Pages bundle:

```sh
npm test
python -m unittest discover -s tests -p 'test_*.py'
npm run build:docs
```

Source configuration is in `js/feedCatalog.js` and `js/topicRegistry.js`. Styling lives in `css/`; the launcher icon's canonical vector is `icons/icon.svg`. The generated `docs/` directory is used for the published site. See [fork customization notes](DISPATCHES.md) for details about the isolated changes and how to merge upstream fixes.

## Credits & license

The Dispatches is maintained by **Error_404** as a visual and regional customization of **[OpenWire by AnsonLai](https://github.com/AnsonLai/OpenWire)**. The original project, authorship, history, and GNU Affero General Public License v3.0 are retained.

[Original project and documentation](https://github.com/AnsonLai/OpenWire) · [License](LICENSE) · [Fork customization notes](DISPATCHES.md)
