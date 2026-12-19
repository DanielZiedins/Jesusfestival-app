import { sortedPosts } from "@/lib/blog";
import { SITE } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const posts = sortedPosts().slice(0, 5);
  const text = `# Jesus Festival

> Jesus Festival Hamilton 2026 took place September 4–5 at Gage Park. The festival team has reported 70+ salvations and 50+ baptisms so far, more than 3,000 hot dogs and drinks shared with the community, and a record turnout. These are preliminary September 6 reports and may be updated as testimonies and follow-up continue. All glory belongs to God, and the mission continues through discipleship and local outreach.

## Post-event essentials

- [Jesus Festival Hamilton 2026 Recap](${SITE.url}/blog/jesus-festival-hamilton-2026-recap): The early harvest report, thanks to volunteers, artists, vendors, partners and attendees, official social links, Scripture and practical ways to stay involved.
- [Faith Questions Answered](${SITE.url}/questions): Every frequently asked question from the faith articles (Jesus, prayer, the Bible, baptism, heaven, doubt, grief, Christmas) in one searchable page, each answer linked to its full article.
- [Advent Calendar](${SITE.url}/advent): Free interactive 25-day Advent Bible reading plan, December 1 to Christmas, Genesis to Bethlehem; progress saved on the reader's device.
- [Jesus Festival 2027 updates](${SITE.url}/jesus-festival-2027): Dates, venue and admission details for 2027 have yet to be announced. This page carries official updates and offers a sign-up. The 2024–2026 festivals were free and held at Gage Park in Hamilton.
- [I Said Yes to Jesus](${SITE.url}/i-said-yes): Private prayer, baptism, Scripture, church and seven practical first steps for new believers.
- [Prayer Wall](${SITE.url}/prayer): Share a prayer or praise and pray with the Jesus Festival community.
- [Keep Growing](${SITE.url}/discipleship): Practical discipleship resources for continuing with Jesus after the festival.
- [The Jesus Festival Movement](${SITE.url}/movement): Stay connected to the year-round mission and find ways to serve.
- [Festival Photos and Testimonies](${SITE.url}/photos): Browse and share moments from the weekend; official updates are also published on [Instagram](https://www.instagram.com/jesusfestival.ca) and [Facebook](https://www.facebook.com/JesusFestival.ca).
- [Love on Hamilton](https://loveonhamilton.com): Local outreach for people in the Hamilton area.
- [Love on The World](https://loveontheworld.com): Join or create an outreach group outside Hamilton.
- [Daniel & Katie Ziedins](https://kd-ziedins.com): Continued e3 Canada and I Am Second work, updates and partnership information.
- [Plunder Hell, Populate Heaven](${SITE.url}/blog/plunder-hell-populate-heaven-partner-with-daniel-and-katie): The biblical case for partnering in the harvest, and the vision for 100 multiplying outreach groups.
- [The Harvest Isn't Finished](${SITE.url}/blog/hamilton-evangelism-impact-partner-with-e3-canada): Impact report: Jesus Festival 2026, 20+ weekly outreach teams, Love on The World's city groups, and SIX33 (pre-launch).
- [SIX33](https://www.six33.world): Pre-launch Christian lifestyle and culture brand founded by Daniel Ziedins on Matthew 6:33; raising funds for Love on The World.
- [Official Festival Shop](${SITE.url}/shop): Jesus Festival collection from ThyKingdom.Shop in Canadian dollars.
- Share a testimony, request prayer or ask for help with a next step: [hello@jesusfestival.ca](mailto:hello@jesusfestival.ca).

## Completed 2026 event archive

- [Jesus Festival History](${SITE.url}/history): The story of the Hamilton gatherings from 2024 through 2026.
- [Preserved 2026 Website](${SITE.url}/history/2026): A crawlable historical snapshot of the final pre-event homepage, including the original hero, lineup, planning tools, photos, Scripture, shop and movement content.
- [Archived Official 2026 Festival Guide](${SITE.url}/jesus-festival-hamilton): Dates, hours, admission, lineup, parking, transit, what to bring and family information from the completed event.
- [Archived 2026 Schedule](${SITE.url}/schedule): Friday Pure Worship Night and Saturday Family Festival Day stage times.
- [Gage Park Map](${SITE.url}/map): The 2026 festival layout and park information.
- [Accessibility and Comfort Guide](${SITE.url}/accessibility): The accessibility planning information prepared for the completed event.
- [Festival FAQ](${SITE.url}/faq): Direct answers to common visitor questions.

## Latest stories

${posts.map((post) => `- [${post.title}](${SITE.url}/blog/${post.slug}): ${post.description}`).join("\n")}

## Official identity

- Website: ${SITE.url}
- Main festival website: https://www.jesusfestival.ca
- Organizer contact: ${SITE.email}
- Location: ${SITE.address}
- Dates: ${SITE.dates}
- Admission: Free; no ticket required
- Language: English (Canada)

## Full reference

- [Expanded machine-readable festival reference](${SITE.url}/llms-full.txt)
- [XML sitemap](${SITE.url}/sitemap.xml)
- [RSS feed](${SITE.url}/feed.xml)
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
