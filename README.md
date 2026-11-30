# Excel BI Akademiya

**Muallif:** [Abdikulova Rayxona](https://github.com/rayxonaabdikulova) (`@rayxonaabdikulova`)

Microsoft Excel va Google Sheets asosida **interaktiv o‘quv platformasi** (o‘zbek tilida).  
Nazariya va amaliy spreadsheet bir ekranda — formula yozasiz, checkpoint tekshiradi, progress saqlanadi.

## Jonli sayt

> Deploy tugagach bu yerga Vercel URL qo‘yiladi.  
> Hozircha loyiha: [github.com/rayxonaabdikulova/Exel-learning](https://github.com/rayxonaabdikulova/Exel-learning)

| Sahifa | Havola (deploydan keyin) |
|--------|---------------------------|
| Bosh sahifa | `/` |
| Kirish | `/sign-in` |
| Ro‘yxatdan o‘tish | `/sign-up` |
| Darslar | `/learn` |

## Nima bor?

- Zamonaviy **landing** sahifa
- **Sign in / Sign up** + mehmon sifatida o‘rganish
- **19 ta dars** — formula, jadval, BI asoslari
- Interaktiv spreadsheet (Fortune Sheet)
- Checkpoint va foydalanuvchi bo‘yicha **progress**
- Light / Dark rejim

## Texnologiyalar

- Next.js 16 (App Router)
- TypeScript, Tailwind CSS
- Zustand (auth + progress)
- Vercel (hosting)

## Lokal ishga tushirish (ixtiyoriy)

```powershell
cd excel-bi-akademiya
npm install
npm run dev
```

Brauzer: [http://localhost:3000](http://localhost:3000)

## Deploy

Batafsil qadamlar: [DEPLOY.md](./DEPLOY.md)

Qisqa: shu GitHub repo → Vercel → **Deploy** → `*.vercel.app` URL.

## Repo

- **GitHub:** https://github.com/rayxonaabdikulova/Exel-learning
- **Branch:** `main`
