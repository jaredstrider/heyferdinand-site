# Ferdinand website

Marketing site for Ferdinand (heyferdinand.com). One static page: open `index.html`.

People, companies and numbers on the page are examples.

## Home page order (27 Nov 2026)

Most important first; each scroll teaches more. Decided by Jared on 27 Nov 2026.

1. Hero: the brain line, Start free, a 30-minute call (the assessment box was taken off the hero on 27 Nov; it lives in `#assess`)
2. What eats your week (`#week`)
3. The company brain (`#brain`)
4. The free assessment (`#assess`): site check for Google and AI search, brand kit, time back, AI team, then sign-up with all of it carried over
5. 23:40 at the kitchen table (`#night`), then say it once in the car (`#how`)
6. Your day: mail, calendar and meetings on every screen (`#everywhere`), customers (`#customers`)
7. Every leading AI model (`#models`), then who does the work: connected or on a computer (`#who`)
8. AI employees (`#hires`), overnight (`#overnight`), AI bots and their computers (`#bots`, `#workstations`)
9. Built for your kind of business (`#kinds`), works with (`#connect`), your rules (`#control`), compare, questions (`#faq`), set up for you (`#setup`)
10. Pricing, download, the mission line, the last call (`#last`)

Styles: `story.css` (`fs-` classes) and `chapters.css` (`st-` classes); motion in `story.js` and `chapters.js`. `chapters.html` holds the source snippets and is not deployed.

## Every page (30 Nov 2026)

- Every "Start free" opens `https://app.heyferdinand.com/start`, the owner's start. Never `/signup`, which is for staff joining a company that already has Ferdinand. On `assess.html` and `setup.html` the buttons marked `data-start` carry the assessment over as `?a=<token>` once there is a result.
- The words are "Sign in", not "Log in", the same as the app.
- All four pages share one top menu (How it works, AI employees, AI bots, Free assessment, Pricing, Questions, Sign in) and one footer.
- `site.js` is on every page. It runs the phone menu, and it holds `CALL_LINK`: put the booking page there and every "Book a 30-minute call" button (`data-call`) opens it. While it is empty the buttons open an email with the details to fill in.

## Phones only (30 Nov 2026)

The order above stays. Below about 700px:

1. The top bar has a Menu button with the same links as the desktop menu (`v2.css`, `.nav-more`).
2. In `#assess` the website box comes straight under the heading, and the four cards follow it.
3. `#overnight` shows four cards spread across the night (23:04, 01:15, 05:30, 07:30) and keeps its one-line explanation.
4. `#workstations` keeps the big screen and the run list; the four small screens are hidden.
5. `#compare` shows Ferdinand against one "Most tools" column, so nothing scrolls sideways.
6. `#download` hides the Mac and Windows pictures and keeps the four download cards.

## Pricing card (30 Nov 2026)

One card. The people slider and Monthly or Yearly are inside it and move its one number (R599 a person a month; yearly is ten months' price for twelve). The "Build your team" tick boxes are gone: they never changed the price.

## Download page (2 Dec 2026)

`download.html` is the full download page: the four apps (this device first), the Mac and Windows pictures from the home page, what each app is for, install steps for Mac, Windows and phones, questions, then Start free. Every download button goes to `https://app.heyferdinand.com/download`, because the installers are behind sign-in. The footer's Download column on every page links here, and the home `#download` band ends with a link to it. Its styles are the home page's, plus a small block in its own head.

## Design v3 (14 Dec 2026)

The site has the apps' Design v3 look (ferdinand/app `docs/DESIGN.md`, "Design v3"): warm dark greys, Ferdinand blue as the one accent, Source Serif 4 for titles, pill buttons, round cards and no glows.

1. `v3.css` loads last on every page. It holds the tokens, the serif (`assets/fonts`, licence in `assets/fonts/OFL.txt`), buttons, cards and the calm overrides. Put new look rules there.
2. Every cool grey in the page styles was changed to its warm v3 grey, and iOS blue to Ferdinand blue.
3. `index.html`, `download.html` and `watch.html` have `data-v3-dark` on `<html>` and stay dark. The other pages follow the device: warm paper in light, warm grey in dark.
4. Not changed: the app pictures (`assets/app/*.webp`) still show the old black app. Re-shoot them from the v3 app.
