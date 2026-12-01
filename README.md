# Laoc
Church website

## The Local Assembly of Christ

A responsive bid prototype for LAOC. The first visitor journeys are weekly Scripture study, local fellowship, salvation onboarding, and a searchable sermon archive.

## Preview

Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000. The site uses static HTML, CSS, and browser JavaScript and can be served from a GitHub Pages project path.

## Content and rollout

The service details, follow-up contact, and original church media require LAOC approval. The study and sermon archive use illustrative content. The site uses crops of the LAOC channel logo and sermon artwork from supplied YouTube screenshots. The featured sermons link to searches within the church channel. Sermon records live in `sermons.js` and use ISO service dates.

## Original brief status

| Section | Implemented | Needed for launch |
| --- | --- | --- |
| A. Current focus | Weekly study and routes for seasonal focus and projects | Approved word for the year or season and current project details |
| B. Start Here | Salvation introduction, beginner reading guide, FAQs, and two draft book recommendations | Approved recommendations and follow-up contact |
| C. Spotlight | LAOC YouTube artwork and church updates routes | Confirmed latest sermon, songs and announcements, podcast feeds, and email signup provider |
| D. Ministry and outreach | Timeline, updates, and participation and support sections | Ministry history, recent updates, and live contacts or forms |
| E. Special projects | Project update section | Project entries and participation contacts or forms |
| F. Archive | Search and filters, sample summaries and notes, transcript display | Original dates and teacher credits, approved notes and transcripts, direct podcast links, and YouTube embeds |
| G. Catalog | Books and audio sections | Products, prices, and approved ordering or checkout |
| H. Games and trivia | Scored study quiz and general Bible trivia | Approved question banks for additional series |
| I. Children | Sample John 15 lesson, parent activity, and interactive question | Approved monthly resources and an expanded age-appropriate activity bank |
| J. Youth | Sample John 15 lesson, study quiz, and Church Answers example | Approved lessons and games, anonymous and named submissions, moderation, and published responses |
| K. Announcements and replays | Announcements and banns board, link to past streams | Approved announcements and banns, and direct replay links or embeds |

Configure approved content in `church-content.js`. List entries accept `title`, `description`, `url`, and `linkLabel`. Use the URL for project participation, catalog orders, or replay playback. The five public POST form destinations are optional and disabled until an HTTPS endpoint is supplied. Configure and test validation, abuse protection, and confirmation responses at the provider. For youth submissions, configure the provider without required sign-in or identity fields and review its metadata and retention settings before enabling anonymous submissions. In `sermons.js`, set `youtubeId` to an approved video ID, `links` to an array of `{label, url}` platform links, and `transcript` to approved text. Youth Q&A needs a moderated workflow before collecting submissions. The rollout still needs editorial approval, content migration, and end-to-end QA. Offline apps, special-event livestreaming, curated playlists, and separate Bible-study feeds are future phases.
