# Ferdinand brand guidelines

Version 1, 24 November 2026. One page for everything people see: the website, the phone, web and desktop apps, emails, videos and posts. The app's detailed build spec is `docs/DESIGN.md` in the ferdinand repo; where the two disagree on an app screen, DESIGN.md wins. This file decides everything else.

## 1. The idea

**You talk. Ferdinand does the rest.** Every business gets a full team: Ferdinand, an assistant you speak to, and AI employees that do the admin, the follow-ups and the enquiries. Nothing goes out without a person's yes.

The brand should feel like a first-party Apple app that happens to run a small business's back office: calm, warm, exact, with earth tones and real work on every screen.

## 2. Names and words

| Say | Never say |
|---|---|
| Ferdinand (he) | the bot, the AI, Ferdy |
| AI employees: AI Sales Outbound, AI Receptionist, AI Marketer, AI Bookkeeper | bots (for these), AI Sales Rep, AI Rep Assistant |
| AI bots: a company's own bots that work on a computer | own AI employee |
| Approve, Edit, Decline | Done, Submit, OK |
| Start free, Sign in, Sign up | Get started now!, Try it today, Log in |

- Sentence case everywhere: headings, buttons, labels, menus. Capitals only where the word always has them.
- Short, plain, active sentences. One idea each. No dashes, no exclamation marks, no "simply", "seamless", "revolutionise" or "unlock the power".
- Say what happens and who does it: "Ferdinand drafts it. You tap Approve." Never "AI-powered automation".
- Money in rand (R1,780.00). Times in 24-hour (07:30). Dates as "29 Nov".
- Example people and companies are made up and say so: Patel Plumbing, Sam Patel, Harlow Foods, Lerato M. South African place names.

## 3. Logo

- The mark is Ferdinand's **white elephant on black**. On a light background it is drawn black. Nothing else changes.
- The app icon is the white elephant on a black rounded square.
- The wordmark is "Ferdinand" in the system font at 600, set beside the mark at the mark's height.
- Clear space round the mark is half its width. Smallest size 16 px.
- Never: a gradient or glow on the mark, the mark in blue, the voice orb used as a logo, the mark inside a circle of colour, Bot HQ or any third-party artwork.

## 4. Colour

Changed on 15 December 2026 (Jared: "We're going away from the harsh colors"). One warm dark canvas, eight earth tones, and status colours that always mean something. The app tokens in `app/docs/DESIGN.md` (v3.2, v3.8b, v3.8c) are the source.

| Role | Dark (default) | Light (by choice) |
|---|---|---|
| Canvas | `#1D1C1A` | `#F5F3EE` |
| Group, card | `#2A2926` | `#FFFFFF` |
| Control, row inside a card | `#34332F` | `#ECE9E2` |
| Text | `#F4F2EE` | `#1D1C1A` |
| Secondary text | `#A29E96` | `#67635B` |
| **Slate** (focus, counts) | `#56718F` | `#4C637E` |
| **Ochre** (a highlighted word) | `#CDB07E` | `#755A2C` |
| Success | `#9DB392` | `#4D6848` |
| Needs a look | `#D69E80` | `#8F4F33` |
| Error, destructive | `#D9908A` | `#8F3E42` |

- **The eight earth tones:** slate `#56718F`, sage `#64805F`, terracotta `#AE6240`, plum `#7C6283`, teal `#3E7B78`, ochre `#A17C3F`, brick `#98474B`, brown `#7F6048`.
- A thing to tap is a button. Never use coloured words for it. A link in a sentence is underlined in the colour of the sentence.
- Never put a coloured outline round a card.
- A status colour always comes with a word or symbol.
- **AI employees** are a white animal (front view) on a rounded square in an earth tone. The corner is 29% of the side, the animal 74%. No ring, halo or tint. These are the standard colours; a customer can change them:

| AI employee | Animal | Colour |
|---|---|---|
| AI Sales Outbound | lion | slate |
| AI Marketer | rhino | plum |
| AI Bookkeeper | buffalo | ochre |
| AI Marketing Engineer | leopard | terracotta |
| Recruitment | lion | sage |
| Property | buffalo | teal |
| A company's own AI bot | its chosen animal | its chosen earth tone |

## 5. Type

- The system font only: SF Pro on Apple, Segoe UI on Windows, Roboto on Android. No webfont.
- Mono (`ui-monospace`) only for codes, ids and amounts in a log. **Never mono capital labels.** They were the main reason the app read as "AI slop" on 23 Nov 2026.
- Numbers in tables, tiles and prices use tabular figures.

| Use | Website | App |
|---|---|---|
| Hero line | 46 to 104 px, 500, tracking -0.035em | 34/41, 700 (large title) |
| Section heading | 30 to 52 px, 500, tracking -0.035em | 22/28, 700 |
| Lead paragraph | 17 to 21 px, 60% white | 17/22 |
| Eyebrow over a heading | 15 px, 500, 60% white, with a 6 px terracotta dot before it | not used |
| Label over a figure | 13 to 15 px, 60% white, sentence case | 13, grey, sentence case |

Letter-spacing is 0 in the apps. Only the website's big headings are tightened.

## 6. Shapes and surfaces

- Cards are filled, never outlined: `#1C1C1E` on black. No borders, no drop shadows on content, no dashed boxes.
- Radius: 6 px buttons on the website, 10 px controls, 14 to 16 px cards, 22 px for the one card that leads a screen, full round for pills, avatars and the microphone.
- Primary button is the opposite of the page: white with black words on dark, black with white words on light. Secondary buttons are filled `#1C1C1E` or `#2C2C2E`.
- Glass blur only on the control layer over moving content: nav bar, tab bar, toasts, sheets.

## 7. Signatures

These are Ferdinand's and are used only where listed.

| Signature | Where | Rule |
|---|---|---|
| White elephant mark | everywhere | see Logo |
| Voice orb | the app's Today first screen | soft slate sphere that breathes; swells while you speak |
| Edge glow and three-line wave | the Talk screen; the website's last call | coloured rim while listening; the wave is white and slate |
| Blue aurora | website hero only | three soft blurred blobs, 35% opacity, desaturated |
| Soft blue glow | website: top of the hero, pricing and AI employee bands; behind Today's orb in the app | a radial wash at 7 to 11%, never on buttons, bars, tabs or cards |

Glow, gradient and colour washes anywhere else are off-brand.

## 8. Motion

- **Website:** the page tells the story as you scroll. The hero's devices rise into place and the Today phone receives a toast; the phone story pins and changes screen with the scroll; the overnight pipeline runs from 23:00 to 07:30; "Every business gets a full team." lights word by word; the last call breathes. One scene per section, never two things competing.
- **Apps:** one standout per screen (DESIGN 12.7): the orb on Today, the edge glow on Talk, the approval card in Chat, the Needs you count on Team, the funnel numbers on Customers. Everything else is still.
- Springs, not linear slides. Toasts, haptics and sheets answer a tap and don't count as the standout.
- With Reduce Motion everything shows its end state and nothing moves.

## 9. Pictures of the product

- Show the real app as it is today, on every platform: iPhone, Android, Mac, Windows and the web. When the app changes, the website's pictures change in the same week.
- Fill every picture with believable work: real-looking emails, names, amounts, times. Never grey skeleton bars, "image here" boxes, lorem ipsum or invented charts.
- Every AI employee in a picture is drawn as its animal on its colour, never as initials.
- Say "Names and numbers are examples." under the hero, and keep the footer line about examples.
- Videos: white line art drawing itself on black, blue `#0A84FF` only for accents such as the phone and message bubbles, an animated person talking in a real place.

## 10. Never

- Purple-to-blue gradients, glowing orbs as decoration, neon, glassmorphism on content.
- Mono capital labels, "View all" on metrics, skeleton shimmer, placeholder content.
- Stock photos of people pointing at screens, robots, brains or circuit boards.
- Apple's logo or trademarks inside the product. Third-party logos only to show what Ferdinand connects to.
- Promising that anything is sent by itself. A person approves every email and post.

## 11. Before anything ships

1. Is it black, filled, sentence case, with one blue?
2. Does every coloured thing mean something?
3. Is every screen the current app with believable content?
4. Are the AI employees called by their names and drawn as their animals?
5. Is there at most one moving thing per section or screen, and does Reduce Motion stop it?
6. Rand, 24-hour times, no dashes, no exclamation marks?
