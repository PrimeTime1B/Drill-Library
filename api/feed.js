/* First Base Friday — Vercel serverless function.
 * GET /api/feed  →  { articles, videos, source, fetchedAt }
 * No dependencies. Fetches Substack + YouTube RSS, with a baked-in fallback.
 * Run locally:  node api/feed.js
 */
'use strict';

const https = require('https');

const SUBSTACK = 'https://correlleprime.substack.com/feed';
const YOUTUBE  = 'https://www.youtube.com/feeds/videos.xml?channel_id=UClPtsSrQTtFLYIFsCHyAoyw';

const FALLBACK = {
  "articles": [
    {
      "title": "Give Yourself Permission to be Inspired",
      "url": "https://correlleprime.substack.com/p/give-yourself-permission-to-be-inspired",
      "date": "2026-12-03",
      "preview": "How I stopped comparing myself to my teammates and started learning from them",
      "image": "https://substackcdn.com/image/fetch/$s_!OhyP!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1bb9963b-b44c-433a-9052-37b02decb0de_2048x1365.jpeg"
    },
    {
      "title": "The Car Ride Home, From the Players Side",
      "url": "https://correlleprime.substack.com/p/the-car-ride-home-from-the-players",
      "date": "2026-11-17",
      "preview": "What I needed to hear after the game, and what I try to say to my own kids now",
      "image": "https://substackcdn.com/image/fetch/$s_!hPlH!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc7f36fa8-3e85-4381-bf79-08751299c712_2242x2957.jpeg"
    },
    {
      "title": "Getting Out of a Slump Without Losing Yourself",
      "url": "https://correlleprime.substack.com/p/getting-out-of-a-slump-without-losing",
      "date": "2026-10-29",
      "preview": "A slump is something you go through. It isn’t who you are.",
      "image": "https://substackcdn.com/image/fetch/$s_!-PpZ!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc0f44ec2-a31e-4951-b5ff-3ef8025b6153_1116x1378.jpeg"
    },
    {
      "title": "Start Here: Person First, Player Second",
      "url": "https://correlleprime.substack.com/p/start-here-person-first-player-second",
      "date": "2026-10-16",
      "preview": "A human who plays baseball, talking to other humans who play",
      "image": "https://substackcdn.com/image/fetch/$s_!0GA2!,w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F552aab3c-30e1-4ba3-b446-21f904e9322a_1244x1244.jpeg"
    },
    {
      "title": "Watch the Game",
      "url": "https://correlleprime.substack.com/p/watch-the-game",
      "date": "2026-10-08",
      "preview": "The difference between watching the game and just looking at it",
      "image": "https://substackcdn.com/image/fetch/$s_!xJPB!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffb6d8d18-2611-4d18-a50d-91d12b45cd46_468x654.jpeg"
    },
    {
      "title": "Know What You Stand For",
      "url": "https://correlleprime.substack.com/p/know-what-you-stand-for",
      "date": "2026-09-23",
      "preview": "2014— 2014 was the best statistical season I ever had as a pro.",
      "image": "https://substackcdn.com/image/fetch/$s_!GJBf!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F213295d9-ad5c-45a0-9780-a9292674942f_768x960.jpeg"
    },
    {
      "title": "Respond, Don’t React",
      "url": "https://correlleprime.substack.com/p/respond-dont-react",
      "date": "2026-09-01",
      "preview": "One moment doesn’t have to own the next pitch",
      "image": "https://substackcdn.com/image/fetch/$s_!C6Ud!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0e519bad-d1b6-42a0-9a80-841f1bc9c977_800x533.jpeg"
    },
    {
      "title": "The Prove it Trap",
      "url": "https://correlleprime.substack.com/p/the-prove-it-trap",
      "date": "2026-08-26",
      "preview": "Shifting from “I have to prove I belong” to “Im here to get better”",
      "image": "https://substackcdn.com/image/fetch/$s_!oLwg!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7a4374f8-e0b1-4a07-a525-2018b87db0b2_900x635.jpeg"
    },
    {
      "title": "I Am Not My Stats",
      "url": "https://correlleprime.substack.com/p/i-am-not-my-stats",
      "date": "2026-08-19",
      "preview": "Developing an identity that goes beyond the stat line",
      "image": "https://substackcdn.com/image/fetch/$s_!Vncl!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc66936c3-eb42-4344-9a59-e00419e09856_2048x1365.jpeg"
    },
    {
      "title": "Timing in the Batter’s Box",
      "url": "https://correlleprime.substack.com/p/timing-in-the-batters-box",
      "date": "2026-08-11",
      "preview": "What does it mean to be on time? How do we get there?",
      "image": "https://substackcdn.com/image/fetch/$s_!7qKZ!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5ef82220-4a3e-44c1-ba50-a02083a0cf75_2048x1478.jpeg"
    },
    {
      "title": "Why Every Hitter Needs an Approach at the Plate",
      "url": "https://correlleprime.substack.com/p/why-every-hitter-needs-an-approach",
      "date": "2026-08-02",
      "preview": "What is an approach and why does it matter?",
      "image": "https://substackcdn.com/image/fetch/$s_!RkGE!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4373e77d-af37-46dc-8720-c3a379b13fc8_3921x2614.jpeg"
    },
    {
      "title": "Welcome to PrimeTimes Creations",
      "url": "https://correlleprime.substack.com/p/welcome-to-primetimes-creations",
      "date": "2026-07-25",
      "preview": "15 Years of Baseball Lessons that go Beyond the Field",
      "image": "https://substackcdn.com/image/fetch/$s_!0GA2!,w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F552aab3c-30e1-4ba3-b446-21f904e9322a_1244x1244.jpeg"
    }
  ],
  "videos": [
    {
      "title": "Are You Fielding The Right Way? (Backyard Drills)",
      "url": "https://www.youtube.com/watch?v=ssUDb4kYxzE",
      "date": "2026-11-30",
      "id": "ssUDb4kYxzE",
      "image": "https://img.youtube.com/vi/ssUDb4kYxzE/hqdefault.jpg",
      "preview": "Want to become a smoother, more reliable infielder? In this video, my boy Corey and I break down a few simple, high-impact baseball…"
    },
    {
      "title": "Stop Guessing on Short Hops!",
      "url": "https://www.youtube.com/shorts/sFMiYhyZM7A",
      "date": "2026-11-27",
      "id": "sFMiYhyZM7A",
      "image": "https://img.youtube.com/vi/sFMiYhyZM7A/hqdefault.jpg",
      "preview": "Stop waiting back and guessing on short hops at first base! Go out to meet the ball, stay through it, and let the throw's velocity stick it…"
    },
    {
      "title": "How to Pick Short Hops at First Base (Stop Guessing!) | First Base Friday",
      "url": "https://www.youtube.com/watch?v=nEuCW8S2zF4",
      "date": "2026-11-27",
      "id": "nEuCW8S2zF4",
      "image": "https://img.youtube.com/vi/nEuCW8S2zF4/hqdefault.jpg",
      "preview": "Welcome back to First Base Friday! Today I’m breaking down one of my favorite first-base throws to field...the short hop. And I'll show you…"
    },
    {
      "title": "3 Steps to Better First Base Footwork | First Base Friday",
      "url": "https://www.youtube.com/shorts/LnQcFiIaMvE",
      "date": "2026-11-20",
      "id": "LnQcFiIaMvE",
      "image": "https://img.youtube.com/vi/LnQcFiIaMvE/hqdefault.jpg",
      "preview": "3 steps to better first base footwork! I'm Correlle Prime, a former pro, and this First Base Friday tip will help you get to the bag and…"
    },
    {
      "title": "First Base Friday: 3 Steps to Better First Base Footwork ⚾ (Pro Baseball Tips)",
      "url": "https://www.youtube.com/watch?v=96oVDm_IWF4",
      "date": "2026-11-20",
      "id": "96oVDm_IWF4",
      "image": "https://img.youtube.com/vi/96oVDm_IWF4/hqdefault.jpg",
      "preview": "Learn first base footwork in 3 simple steps! As a former pro I've learned so many tips and tricks over my career. Today, I show first…"
    },
    {
      "title": "WHAT HAPPENED at This Soccer Game | My Sons Are GOATED ⚽",
      "url": "https://www.youtube.com/watch?v=PfjqF0utwes",
      "date": "2026-11-11",
      "id": "PfjqF0utwes",
      "image": "https://img.youtube.com/vi/PfjqF0utwes/hqdefault.jpg",
      "preview": "Game day with the Prime family! Watch Corey and Crew DOMINATE the soccer field, scoring multiple goals while the whole family cheers them…"
    },
    {
      "title": "From Banana Ball to Dad Life | What My Off-Season REALLY Looks Like",
      "url": "https://www.youtube.com/watch?v=dee6uJSTS8g",
      "date": "2026-10-27",
      "id": "dee6uJSTS8g",
      "image": "https://img.youtube.com/vi/dee6uJSTS8g/hqdefault.jpg",
      "preview": "Playing Banana Ball on the road with the Indianapolis Clowns is an incredible blessing, but nothing beats walking through the front door…"
    },
    {
      "title": "Treat your GLOVE like it's your BAT?!?! | Infield Baseball Hack",
      "url": "https://www.youtube.com/shorts/vz3kGP8KK3k",
      "date": "2026-10-23",
      "id": "vz3kGP8KK3k",
      "image": "https://img.youtube.com/vi/vz3kGP8KK3k/hqdefault.jpg",
      "preview": "Want to become a lockdown infielder and secure every tough throw across the diamond? In this video, we break down why you need to treat the…"
    }
  ]
};

function get(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, {
      headers: { 'User-Agent': 'FirstBaseFridayLibrary/1.0 (+https://first-base-friday-drills.vercel.app)' }
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return get(res.headers.location).then(resolve, reject);
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error('HTTP ' + res.statusCode + ' for ' + url));
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    });
    req.on('error', reject);
    req.setTimeout(12000, () => { req.destroy(new Error('timeout')); });
  });
}

function decode(s) {
  return String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function preview(html, max) {
  const text = decode(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '').replace(/[,.;:]+$/, '') + '…';
}

function isoDate(s) {
  if (!s) return '';
  const d = new Date(s);
  if (isNaN(d.getTime())) {
    const m = String(s).match(/(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[0] : '';
  }
  // Calendar date in America/New_York, not raw UTC (a late-evening ET post
  // would otherwise show as the next day).
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric', month: '2-digit', day: '2-digit'
  });
  return fmt.format(d); // YYYY-MM-DD
}

function tag(block, name) {
  const re = new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i');
  const m = block.match(re);
  return m ? decode(m[1].trim()) : '';
}

function attr(block, name, attrName) {
  const re = new RegExp('<' + name + '\\b[^>]*?\\b' + attrName + '="([^"]+)"', 'i');
  const m = block.match(re);
  return m ? decode(m[1]) : '';
}

function parseSubstack(xml) {
  const items = [];
  const re = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = re.exec(xml))) {
    const b = m[1];
    const title = tag(b, 'title');
    const url = tag(b, 'link') || attr(b, 'link', 'href');
    if (!title || !url) continue;
    let image = attr(b, 'enclosure', 'url');
    if (image && image.indexOf('w_256') !== -1) image = image.replace('w_256', 'w_800');
    items.push({
      title: title,
      url: url,
      date: isoDate(tag(b, 'pubDate')),
      preview: preview(tag(b, 'description'), 180),
      image: image || ''
    });
  }
  return items;
}

function parseYouTube(xml) {
  const items = [];
  const re = /<entry>([\s\S]*?)<\/entry>/gi;
  let m;
  while ((m = re.exec(xml))) {
    const b = m[1];
    const title = tag(b, 'title');
    const vid = tag(b, 'yt:videoId');
    const url = attr(b, 'link', 'href') || (vid ? 'https://www.youtube.com/watch?v=' + vid : '');
    if (!title || !url) continue;
    items.push({
      title: title,
      url: url,
      date: isoDate(tag(b, 'published')),
      id: vid || '',
      image: vid ? 'https://img.youtube.com/vi/' + vid + '/hqdefault.jpg' : attr(b, 'media:thumbnail', 'url'),
      preview: preview(tag(b, 'media:description'), 140)
    });
  }
  return items;
}

async function getFeeds() {
  const out = {
    articles: FALLBACK.articles.slice(),
    videos: FALLBACK.videos.slice(),
    source: 'fallback',
    fetchedAt: new Date().toISOString()
  };
  try {
    const [subXml, ytXml] = await Promise.all([get(SUBSTACK), get(YOUTUBE)]);
    const articles = parseSubstack(subXml);
    const videos = parseYouTube(ytXml);
    if (articles.length) out.articles = articles;
    if (videos.length) out.videos = videos;
    if (articles.length || videos.length) out.source = 'live';
  } catch (err) {
    out.error = String(err && err.message ? err.message : err);
  }
  return out;
}

async function handler(req, res) {
  const data = await getFeeds();
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.statusCode = 200;
  res.end(JSON.stringify(data));
}

module.exports = handler;

if (require.main === module) {
  getFeeds()
    .then((d) => {
      console.log(JSON.stringify(d, null, 2));
      const ok = d.source === 'live' && d.articles.length && d.videos.length;
      if (!ok) {
        console.error('FEED_TEST_FAIL source=' + d.source + ' articles=' + d.articles.length + ' videos=' + d.videos.length);
        process.exit(1);
      }
      console.error('FEED_TEST_OK articles=' + d.articles.length + ' videos=' + d.videos.length + ' source=' + d.source);
    })
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
