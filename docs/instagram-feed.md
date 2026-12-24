# Instagram feed (@coolcom.in)

The homepage "Ink, paper and a camera" section shows the latest 12 posts from @coolcom.in, read live through Instagram's official API. If the feed can't load, the section still shows the follow link, so nothing looks broken.

## How it works

- `api/instagram.js` asks Instagram for the latest 12 posts and the post count, and returns them to the page. Vercel caches the answer for an hour.
- `api/ig-refresh.js` runs every Monday (cron in `vercel.json`). Instagram tokens last 60 days, so it swaps in a fresh one each week.
- The token is kept in a Vercel Global Config store (Vercel's new name for Edge Config) called `portfolio-instagram`, never in the page.

## One-time setup

1. **Professional account.** In the Instagram app: Settings → Account type and tools. @coolcom.in must be a Creator or Business account.
2. **Meta app.** At developers.facebook.com: Create app → choose the Instagram use case ("Instagram API with Instagram login"). The app can stay in development mode, because it only reads your own account.
3. **Token.** In the app: Instagram → API setup with Instagram login → Generate access tokens → add @coolcom.in and log in. Copy the token. It needs the `instagram_business_basic` permission.
4. **Token store.** Already done: the `portfolio-instagram` Global Config store exists and is connected to the project, which added the `GLOBAL_CONFIG` variable. In Vercel: Storage → portfolio-instagram → Items, add an item with key `ig_token` and the token as its value.
5. **Variables.** In the project's Settings → Environment Variables (Production):
   - `VERCEL_API_TOKEN`: a token from your Vercel account settings → Tokens, so the weekly refresh can save the new token.
   - `CRON_SECRET`: any long random string. Vercel sends it with the cron call, so nobody else can trigger the refresh.
6. **Deploy**, then open `/api/instagram`. You should see your username, post count and 12 posts.

## If it stops working

Open `/api/instagram`. "Instagram is not connected yet" means the token is missing. "Instagram did not answer" usually means the token expired: generate a new one (step 3) and paste it into the `ig_token` item.
