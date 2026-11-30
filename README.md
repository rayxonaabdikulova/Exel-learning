# Excel BI Akademiya

Microsoft Excel va Google Sheets bo‘yicha interaktiv o‘quv platformasi (o‘zbek tili).  
Nazariya va amaliy spreadsheet bir ekranda — brauzerda ishlaydi.

**Muallif:** [Abdikulova Rayxona](https://github.com/rayxonaabdikulova) (`@rayxonaabdikulova`)

## Jonli sayt

🌐 **[https://excel-bi-akademiya.vercel.app](https://excel-bi-akademiya.vercel.app)**

| Sahifa | URL |
|--------|-----|
| Bosh sahifa | [/](https://excel-bi-akademiya.vercel.app/) |
| Ro‘yxatdan o‘tish | [/sign-up](https://excel-bi-akademiya.vercel.app/sign-up) |
| Kirish | [/sign-in](https://excel-bi-akademiya.vercel.app/sign-in) |
| Darslar | [/learn](https://excel-bi-akademiya.vercel.app/learn) |

Repozitoriya: [github.com/rayxonaabdikulova/Exel-learning](https://github.com/rayxonaabdikulova/Exel-learning)

## Loyiha haqida

Excel BI Akademiya — Excel / Sheets asoslarini amaliy mashqlar bilan o‘rgatadigan web-ilova.

- Landing sahifa (brend, CTA, imkoniyatlar)
- **Sign up / Sign in** + mehmon rejimi
- 19 ta interaktiv dars (`/learn`) — checkpoint va formula tekshiruvi
- Progress foydalanuvchi bo‘yicha saqlanadi (brauzer `localStorage`)
- Light / Dark rejim
- Fortune Sheet asosidagi spreadsheet muhiti

> Auth hozircha portfolio/demo uchun lokal (qurilmada). Keyin Clerk yoki Supabase ulash mumkin.

## Texnologiyalar

- Next.js 16 (App Router)
- TypeScript, Tailwind CSS
- Zustand (state + persist)
- Fortune Sheet
- Deploy: **Vercel**

## Lokal ishga tushirish

```powershell
cd "d:\exel learning\excel-bi-akademiya"
npm install
npm run dev
```

Brauzer: [http://localhost:3000](http://localhost:3000)

## Build

```powershell
npm run lint
npm run build
npm start
```

## Deploy

Batafsil: [DEPLOY.md](./DEPLOY.md)

Production: [excel-bi-akademiya.vercel.app](https://excel-bi-akademiya.vercel.app)
