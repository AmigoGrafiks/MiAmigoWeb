# Telekinesis Studios Website (Next.js 14)

Professional online catalog website for **Telekinesis Studios** with services, portfolio, WhatsApp quote CTAs, and contact flow.

## Tech Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- shadcn-inspired UI components
- lucide-react icons
- framer-motion animations

## 1) Install & Run

### If installs fail with proxy/403 errors
Run:
```bash
npm run install:unblock
```
This command removes broken proxy env variables for the install process, rewrites a local `.npmrc`, and retries install in a clean environment.

```bash
npm install
npm run dev
```
Open http://localhost:3000

Production:
```bash
npm run build
npm run start
```

## 2) Replace Logo and Images

## Binary assets workflow
- See `docs/binary-assets-workflow.md` for the practical pattern.
- Editable logo source: `assets/brand/telekinesis-logo-master.svg`
- Logo export spec: `assets/brand/telekinesis-logo.spec.json`
- Check binary sizes before commit: `npm run asset:check`

- Replace logo file: `public/brand/telekinesis-logo.svg`
- Favicon icon: `src/app/icon.svg`
- Service placeholder images: `public/placeholders/service-*.svg`
- Portfolio placeholder images: `public/placeholders/portfolio-*.svg`
- OpenGraph image: `public/og/telekinesis-og.svg`

## 3) Add/Edit Services
Edit `src/data/services.ts`.
Each service uses this shape:
- `slug`
- `name`
- `shortDescription`
- `bullets`
- `requirements`
- `typicalTurnaround`
- `gallery`

## 4) Add/Edit Portfolio Items
Edit `src/data/portfolio.ts`.
Each item supports:
- `title`
- `category` (Design, Branding, Signage, Car Branding, Window Branding, Embroidery, Packaging, Digital)
- `tags`
- `images`
- `description`
- `clientName` (optional)

## 5) Deploy to Vercel
1. Push repo to GitHub.
2. Import project in Vercel.
3. Vercel detects Next.js automatically.
4. Build command: `npm run build`, output: `.next`.

## 6) Contact API and Email Integration
Current form posts to `POST /api/contact` and logs payload server-side (`src/app/api/contact/route.ts`).

### Connect Resend later
- Install: `npm i resend`
- Use `RESEND_API_KEY` in env.
- In API route, replace `console.log(payload)` with `resend.emails.send(...)`.

### Connect Nodemailer later
- Install: `npm i nodemailer`
- Add SMTP env vars.
- In API route, configure transport and send mail from payload.

Both options can be added without changing front-end forms.
