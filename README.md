# listing-check-nextjs

Scam listings reuse photos of real homes and real agents. Check before you pay a deposit.

## Decisions

**Use the provider's snippet unchanged.** The script tag and the attribution line stay exactly as supplied.

**Keep the referral code in one place.** App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

**Be upfront about limits.** Never pay a deposit before seeing the place in person.

**Small.** The widget component must stay a client component; the page itself can remain a server component.

## Using it

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

## Snippet

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## Open questions

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

## Related

See also https://faceecho.com (hosted face search).

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

MIT
