# Order Command Center

Next.js microfrontend deployed to Cloudflare Workers using OpenNext.

## Route

- Production path: `/order`
- Worker URL: `https://mfe-order.zazin.workers.dev/order`

## Commands

```bash
npm install
npm run check
npm run deploy
```

## Notes

- All content is hardcoded in the app source.
- Request logging is emitted with `console.info` during page render.
- The app is configured with `basePath` so it can be reverse-proxied under the shell worker.
