# Kona Shopify theme

This branch is the Kona website rebuilt as a Shopify Online Store 2.0 theme. The design is the same as the current site on `main`: the same markup, class names and stylesheet (`assets/kona-styles.css` is `src/styles.css` with only the four image paths changed). Nothing here is live. The current site keeps running from `main` until you choose to switch.

## What every button does now

| Button or link | Before (on `main`) | On Shopify |
| --- | --- | --- |
| Join the waitlist form | Waited 0.7 s and saved nothing | Saves the email as a Shopify customer tagged `waitlist`, plus the child's age (`age-3-4` etc.) and, on a world page, the world (`world-dinosaurs`). Shopify's own form handling adds spam protection and checks the email. |
| Nav: Our Toys, Our Story, Join the waitlist | Scrolled on the page | Same on the home page; from any other page they go back to the home page section |
| Nav: How It Works | Went to a section that isn't on the page | Scrolls to the worlds until the "How it works" section is turned on in the theme editor (it ships with the theme, switched off, as on the current site) |
| World cards (4) | Went nowhere | Open that world's page with its toys (the Shopify collection with the same handle). Before the collection exists, and on the pre-launch page, they go to the waitlist |
| Blog cards and Read all stories | Went to the same section | Open the real blog posts once you publish any; until then they show the current three sample cards and link to the blog |
| Instagram | `#` | Opens instagram.com/kona_play in a new tab |
| Contact | `#` | Opens the Contact page (Shopify contact form, emails you). On the locked pre-launch page it opens the contact email you set, or Instagram |
| kona-store.com | `#` | Home page |

Extra pages that came with the move, in the same colours and fonts: world pages, product page, cart and checkout (Shopify's), blog, article, contact, search, 404 and gift card.

## Before launch (password page)

Shopify shows `templates/password.json` to visitors while the store is locked. It is the same full page as the current site, with a working waitlist. Store pages (worlds, blog, contact) open only once the store is unlocked.

## Setup in Shopify (steps for the store owner)

1. Open a Shopify store. Pick the plan and accept Shopify's terms yourself.
2. Turn on two-step sign-in for every staff account (Settings > Users and permissions).
3. Online Store > Themes > Add theme > Connect from GitHub, pick this repository and the `shopify-theme` branch. Shopify then syncs every push to this branch.
4. Online Store > Preferences: keep the password on until launch, and make sure Google reCAPTCHA / hCaptcha spam protection is on for contact and customer forms.
5. Products > Collections: create `animal-kingdom`, `magical-creatures`, `dinosaurs` and `vehicles`. The world cards link to them automatically.
6. Online Store > Pages: create a page with the handle `contact` and the template `page.contact`.
7. Customers: filter by the tag `waitlist` to see sign-ups; the age and world tags sit beside it.
8. When ready to launch, point kona-store.com at Shopify (Settings > Domains) and remove the store password.

## Notes

- `assets/hero-video.mp4` is 14.5 MB. Shopify allows it, but the page loads faster if you upload a smaller copy to Content > Files and pick it in the hero section's Video setting.
- The four world colours, ages, piece and character counts come from the current site. On a world page they can be changed per collection with the metafields `kona.color`, `kona.ink`, `kona.paper`, `kona.paper_deep`, `kona.ages`, `kona.pieces`, `kona.characters`.
- Checked with Shopify's theme-check: no errors apart from image width/height hints, left as-is so the images keep their current sizing, and the Google Fonts link, which the current site also uses.
