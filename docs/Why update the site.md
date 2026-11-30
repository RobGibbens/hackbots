# Why update the site

Speaker notes for a leadership meeting, about 15 minutes. Two tabs: [fpsrobotics.com](https://www.fpsrobotics.com/) and the preview, [robgibbens.github.io/hackbots](https://robgibbens.github.io/hackbots). For each point, say it, show the current site, then show the new site.

The first four points are what a visitor can do. The last five are the site itself: a current design, links that work, accessibility, Season results from The Blue Alliance, and updates through a markdown file.

## Before you walk in

- Fill in the accessibility tool name in point 7. The scores stay either way.
- Open [Resources](https://www.fpsrobotics.com/resources.html) and click **Splitting Water Activity**. If that PDF loads, pick another row from the list at the bottom that still fails, and drop every row that now loads.
- Leave the contact email alone unless the address on [the current contact page](https://www.fpsrobotics.com/contact.html) fails when you click it with the page's own script running. The bare `/cdn-cgi/l/email-protection` address often fails only when that script is absent.
- Leave the Cento Bold font row in the list. It is a stylesheet failure, and nobody in the room will click it.
- Open the [2026 Season](https://robgibbens.github.io/hackbots/seasons/2026) once, so the record has loaded before you reach point 8.
- The shirt block on Donate is visible through December 15, 2026. After that date the block hides itself. The Donation instructions and the Sponsor pointer stay.

## Open

Say this before either site is on screen.

> The site has one job. The Hackbots website is the public face for the team. Team members and families are already plugged in, but a person who has just met the Hackbots should leave knowing two things: how a student joins, and how to support the team. That support might be a Donation, a Sponsor, or a Mentor.
>
> The current site is familiar to people who already know the team. These pages are for the parent, the student, and the company who do not.
>
> I'll take nine comparisons. For each one I'll say the point, open the current site, then open the new one.

## 1. Support

Say:

> At an outreach appearance, when someone asks how to give, the answer should be the site. The current site never says how to make a Donation. On Sponsors, the Platinum paragraph and the Gold paragraph are the same text, so a company cannot tell what the larger gift buys. The names on that page are not kept to this season.

Current site: [home](https://www.fpsrobotics.com/), then [Sponsors](https://www.fpsrobotics.com/sponsors.html). Point at the absence of a Donation path, then at the identical Platinum and Gold paragraphs.

New site:

- [Home](https://robgibbens.github.io/hackbots/). Point at **Support Us**.
- [Donate](https://robgibbens.github.io/hackbots/donate). Point at the Education Foundation link, the memo `3414 Hackbots`, the check address, the shirt line (a Shirt name, $250, separate from a Sponsor tier), Mentorship, and the pointer to Sponsors.
- [Sponsors](https://robgibbens.github.io/hackbots/sponsors). Point at this Season's Sponsors, the single benefit table, and **Become a sponsor**.

If someone notices that Platinum and Gold still match in the new table, that is the current offer, written once. Stay on this Season's names, the Donation path, and **Become a sponsor**.

## 2. Join

Say:

> The current home already has a way in. **Join Hackbots** sits under Who Are We and opens the team form. The new home puts that same form on the first screen, and About says who can join: every Student in grades 9–12, and the roster is not cut.

Current site: [home](https://www.fpsrobotics.com/). Scroll past **Who Are We**, the mission, and the vision. Point at **Join Hackbots**. It opens the team form.

New site:

- [Home](https://robgibbens.github.io/hackbots/). Point at **Join Our Team**. It opens the same form.
- [About](https://robgibbens.github.io/hackbots/about). Point at **Who can join**: every Student in grades 9–12 is welcome, and the roster is not cut. **Join the team** is the same form.

## 3. News

Say:

> Facebook and GroupMe stay for the people already there. A family or a Sponsor should be able to read News without creating an account. The current site has nowhere to put a story.

Current site: the navigation on [fpsrobotics.com](https://www.fpsrobotics.com/). Home, Calendar, Outreach, Sponsors, Team History, Contact, Resources. No News.

New site: [home](https://robgibbens.github.io/hackbots/), the three latest stories, then [News](https://robgibbens.github.io/hackbots/news).

## 4. The next Event

Say:

> The Google Calendar is the right tool for the team. A family wants the next competition and the next outreach appearance in a list they can read. Both are Events. The full calendar stays underneath that list.

Current site: [Calendar](https://www.fpsrobotics.com/calendar.html). Point at the embedded calendar, which holds every team date.

New site: [Calendar](https://robgibbens.github.io/hackbots/calendar). Point at the upcoming Events, then at the same Google Calendar below them. The home page also shows the three soonest.

## 5. Modern design

Say:

> The current home is mostly statements. The new home is a current layout, with photographs of Students, the shop, and the crowd. That first screen is what a Sponsor sees, and it is who a Donation is for.

Current site: [home](https://www.fpsrobotics.com/).

New site: [home](https://robgibbens.github.io/hackbots/). Stop on the two homepages.

## 6. Links that work

Say:

> A parent who follows a link on the current site can land on an error. On the new site, the pages, the contact email, and the documents we link all resolve.

Current site: [Resources](https://www.fpsrobotics.com/resources.html). Click the link you confirmed before the meeting, starting with **Splitting Water Activity**.

New site: [Contact](https://robgibbens.github.io/hackbots/contact). Point at the email, a real link to team3414hackbots@gmail.com.

Leave the list at the bottom of these notes on screen if the room wants every address.

## 7. Accessibility

Say, with both homepages still up:

> An accessibility check scored the current site 6.7 and the new site 9.6.

Tool name, if you still have it: _______________

Name the tool in that sentence when the blank is filled in. The two numbers are the point either way.

## 8. The Blue Alliance

Say:

> Season results should stay accurate without Students retyping them. Team History on the current site is a page someone has to rewrite. The new Season page loads the events, the record, and the awards from The Blue Alliance.

Current site: [Team History](https://www.fpsrobotics.com/team-history.html).

New site: [2026 Season](https://robgibbens.github.io/hackbots/seasons/2026). The file behind that page is a short card: the Game Rebuilt, the Robot Spotlight, one sentence, and two links. The match results are not in the file.

If world rank, EPA, and the other ranking numbers are on screen, one clause is enough: those come from Statbotics. The line under the record says where each set of numbers came from.

## 9. Updating it

Say:

> News, an Event, a Season, and a Sponsor are each one markdown file in the repo. Open a pull request, merge it to main, and GitHub publishes the site. Nobody edits the page design to post a story or add a Sponsor. That is how the sponsor list and the links stay true after launch.

Show [gm.md](https://github.com/RobGibbens/hackbots/blob/main/src/content/sponsors/gm.md) beside the live [Sponsors](https://robgibbens.github.io/hackbots/sponsors) page. The file is the name, the tier, one sentence, the site, the Season, and the logo.

The same pattern is four folders:

- `src/content/news`
- `src/content/calendar`
- `src/content/seasons`
- `src/content/sponsors`

The written steps, if someone asks who does this, are [How to add News](how-to-add-news.md), [How to add an Event](how-to-add-events.md), [How to add a Season](how-to-add-a-season.md), and [How to add a Sponsor](how-to-add-a-sponsor.md).

## Close

> The ask is to approve this as the public site. Facebook, GroupMe, and the Google Calendar stay. Changing the domain is the follow-up, after this approval. Until then, the preview is robgibbens.github.io/hackbots.

## Links checked on the current site

Confirm each of these in a normal browser before the meeting. Drop any row that now loads.

| Status | URL | Where it is linked |
| --- | --- | --- |
| 406 Not Acceptable | https://www.farmington.k12.mi.us/ | Farmington Public Schools |
| 410 Gone | https://docs.google.com/spreadsheets/d/1cqsKdg9aE1oKRzmnpvsZPe6HRZ8T1J3m4m3cLFZ52os/edit?gid=1115838130 | 2024 Season Gantt Chart, on Resources |
| 403 Forbidden | https://grabcad.com/chris.ely-1/models | Previous CAD Models, on Resources |
| 410 Gone | https://docs.google.com/spreadsheets/d/1UBKVQe_yV_a41Q239WvxspjNAZpa4Xsz1HdXtlGVg78/edit | QFD Template, on Resources |
| 410 Gone | https://docs.google.com/spreadsheets/d/1zFzQkf7zdD6uBYO0eqTpnWZPwqW_y30E6deiLpOufbc/edit?usp=sharing | Reefscape 2025 QFD, on Resources |
| 404 Not Found | https://www.fpsrobotics.com/cdn-cgi/l/email-protection | Contact email. Demo this only if the address fails when clicked on the contact page. |
| 404 Not Found | https://www.fpsrobotics.com/uploads/1/3/3/0/133049844/splitting_water.pdf | Splitting Water Activity, on Resources. This is the click to use if it still fails. |
| 404 Not Found | https://www.fpsrobotics.com/files/theme/fonts/Cento-bold??1788474134 | Cento Bold, in the stylesheet. Leave this one in the list and off the screen. |

## What comes next

If this is approved, the follow-up is:

- Move the code to the Hackbots' GitHub account.
- Set up Cloudflare Pages.
- Set up the GitHub pipeline that publishes the site to Cloudflare.
- Change the DNS settings for fpsrobotics.com.
- Teach the Programming Group how to update the site.
