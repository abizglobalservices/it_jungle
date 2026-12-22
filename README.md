# IT JUNGLE (rebranded archival copy)

IT JUNGLE website (primary red #E10600, secondary white), static build published 2026-12-22.

- Live copy: https://abizglobalservices.github.io/it_jungle/?v=9
- Repo: https://github.com/abizglobalservices/it_jungle
- Pages: 13 (Home, About, Book a Call, Career, Contact, Long-Form Video Editing, Podcast Editing, Short-Form Video Editing, YouTube Growth Partnership, Career: YouTube Growth Strategist, Career: Email Marketing, Career: Long-Form Video Editor, Editors Table Invite)

## Legal note

All branding, text, images, videos and other content belong to their respective owners. See LICENSES.md for third-party components.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ . To simulate the GitHub Pages sub-path, serve the parent folder and open http://localhost:8000/it_jungle/ .

## Notes

- Third-party trackers were removed (Google Tag Manager / GA4 via Site Kit, Site Kit events provider, and a custom WPCode analytics snippet that sent events to a Google Sheet and GeoJS).
- Forms are visually preserved but real submission is disabled by a local guard script; connect them to a form backend before real use. The IJCHAT live-chat widget UI is preserved but its WordPress chat API does not run on static hosting; the guard returns a local fallback reply.
- WordPress backend features (wp-admin, database, search, form storage, live chat answers, analytics) do not run on static hosting.
