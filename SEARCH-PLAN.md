# Elshadai Productions search plan

The goal is qualified enquiries for gospel music and video direction. Use the following queries as starting hypotheses. No monthly search volumes or rankings have been assumed.

| Audience and example searches | Landing page | Primary action |
| --- | --- | --- |
| Artists looking for “Tamil gospel music director” or “Christian song production in Tuticorin” | [/gospel-music-direction/](https://elshadaiproductions.com/gospel-music-direction/) | Share a demo and request an arrangement quote |
| Worship teams searching for “Tamil Christian music video director” or “gospel video production Tamil Nadu” | [/gospel-video-direction/](https://elshadaiproductions.com/gospel-video-direction/) | Send the track, location and preferred shoot date |
| “கிறிஸ்தவ பாடல் இசையமைப்பாளர் தூத்துக்குடி” | [/ta/gospel-music-direction/](https://elshadaiproductions.com/ta/gospel-music-direction/) | Discuss recording a song |
| “தமிழ் கிறிஸ்தவ பாடல் வீடியோ இயக்கம்” | [/ta/gospel-video-direction/](https://elshadaiproductions.com/ta/gospel-video-direction/) | Discuss the shoot |
| Churches planning a service, conference or concert | [English](https://elshadaiproductions.com/church-live-streaming/) and [தமிழ்](https://elshadaiproductions.com/ta/church-live-streaming/) | Send a venue brief |
| People looking for Subha Jean’s Unga Anbu or the people behind it | [/work/unga-anbu/](https://elshadaiproductions.com/work/unga-anbu/) | Watch the song and explore related services |

## Release

1. Run `npm ci`, `npm run lint` and `npm run build` with Node 24. The build checks the generated HTML. Use `npm run preview` for a local review.
2. Publish the contents of `dist` to the existing domain root, preserving nested directories, the Apache file and all assets. Use directory index files for each page. Remove any global single-page fallback that rewrites service pages to the homepage. Serve missing URLs with HTTP 404.
3. Confirm HTTPS and the preferred domain https://elshadaiproductions.com/ on the host. Verify that all eight sitemap URLs return 200, the titles and canonical URLs match, and the English and Tamil links work in both directions. Check the watch page on a phone, especially YouTube playback. Check the service selected after each quote link. Test a real form submission only with permission.
4. Check [robots.txt](https://elshadaiproductions.com/robots.txt), [sitemap.xml](https://elshadaiproductions.com/sitemap.xml), the founder image and the YouTube thumbnail from the public internet. Check that the host and any CDN allow search crawlers to fetch the public pages and assets.
5. In verified [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/), submit the sitemap. Use URL Inspection on both direction pages and their Tamil equivalents. Check the watch page in [Rich Results Test](https://search.google.com/test/rich-results) and run [PageSpeed Insights](https://pagespeed.web.dev/) on the homepage and one guide. Record any indexing or video availability problems.

## First week

- Export the prior 28 days of page and query data where available. Separate branded queries, song titles and service searches. Record impressions, clicks, click-through rate and average position by page, country and device.
- Review the studio’s Google Business Profile if eligible. Keep its phone, website, real service areas and business name consistent. Use the actual studio and crew photographs. Do not invent a street address or additional offices.
- Ask collaborators who control the official video descriptions to credit the actual contributors and link to the matching project page when useful. The original [Unga Anbu credits](https://www.youtube.com/watch?v=AFh7u-f-60U) distinguish the song producer, musicians, sound engineer and filming team.
- Use John Praison as founder and music director. Credit John Allson as technology advisor, with his [portfolio](https://johnallson.onrender.com/) and separate [OswaldStack](https://oswaldstack.com/) affiliation. Keep third-party business links out of the studio’s social identity list.

## Weeks two to four

- Get confirmed public release dates, primary credits and shooting or recording details for Kaividavillai, Thavithin Kumaraane and Vardhiludhuru. Add an individual watch page only where the artist permits embedding and the material is specific to that production.
- For each new page, answer a real production question using details from the session. Include a useful still with permission, the video, factual credits and a link to the service delivered. Keep the visible facts, structured data, internal links and sitemap consistent.
- Record qualified enquiries by service and referral source in the booking log. A quote button click alone does not establish a lead. Where analytics is configured with consent, measure completed forms separately from WhatsApp and telephone clicks. Never send contact details, demos or message text to analytics.
- At day 28 compare the same measures with the prior period. If traffic is limited, review over a longer period. Investigate crawling first when impressions are absent, titles and query intent when impressions produce few clicks, and the relevant portfolio example and booking path when visitors rarely enquire.
- Check a small repeatable sample of English and Tamil AI search questions. Record the date, cited URLs, and whether the response correctly identifies the services, studio location and people. Treat these samples as qualitative observations. No ranking or inclusion is guaranteed.

## Reference

[Google Search fundamentals](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Video markup](https://developers.google.com/search/docs/appearance/structured-data/video) · [Language alternatives](https://developers.google.com/search/docs/specialty/international/localized-versions)
