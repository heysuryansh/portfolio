# Instagram feed (@coolcom.in)

The homepage "Ink, paper and a camera" section shows the latest 12 posts from @coolcom.in, read live through Meta's official API. If the feed can't load, the section still shows the follow link, so nothing looks broken.

## How it works

- `api/instagram.js` asks Meta for the latest 12 posts and the post count, and returns them to the page. Vercel caches the answer for an hour.
- The access token is kept in a Vercel Global Config store called `portfolio-instagram` (key `ig_token`), never in the page.
- The token is a business token from the Meta app "Portfolio feed". Meta's setup says it does not expire, so there is no refresh job.

## What was set up (Dec 2026)

1. @coolcom.in is a Professional Instagram account.
2. Meta app "Portfolio feed" at developers.facebook.com, with the Instagram use case, connected to the "Suryansh Srivastava" business portfolio.
3. @coolcom.in added as an Instagram Tester of the app, and the invite accepted in Instagram (Settings → Apps and websites → Tester Invites).
4. A login configuration, "Instagram API (unified login)", created from Meta's template.
5. Token generated under "Generate access tokens" and saved in the Vercel store as `ig_token`.

## If it stops working

Open `/api/instagram`. The answer says what is wrong:

- "Instagram is not connected yet": the `ig_token` item is missing from the store.
- "Instagram did not answer": Meta's reason is in the Vercel function log (Project → Logs). Usually the token was revoked. Generate a new one in the Meta app (Use cases → Instagram API → Generate access tokens) and replace the `ig_token` value in Vercel: Storage → portfolio-instagram → Items.
