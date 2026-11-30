# Deploy qo‘llanma (Vercel)

Sayt **Next.js** — eng oddiy va barqaror joy: [Vercel](https://vercel.com).

## 1. GitHubga yuklash

```powershell
cd "d:\exel learning\excel-bi-akademiya"
git init
git add .
git commit -m "Excel BI Akademiya: landing, auth, learn app"
```

GitHubda yangi repo oching, keyin:

```powershell
git remote add origin https://github.com/USERNAME/excel-bi-akademiya.git
git branch -M main
git push -u origin main
```

## 2. Vercelga ulash

1. [vercel.com](https://vercel.com) ga kiring (GitHub bilan).
2. **Add New Project** → shu reponi tanlang.
3. Framework: **Next.js** (avtomatik).
4. Root directory: loyiha ildizi (`excel-bi-akademiya`).
5. **Deploy**.

Bir necha daqiqada URL chiqadi: `https://....vercel.app`

## 3. CLI orqali (ixtiyoriy)

```powershell
npm i -g vercel
cd "d:\exel learning\excel-bi-akademiya"
vercel login
vercel
vercel --prod
```

## Hozirgi auth haqida

- **Sign up / Sign in** brauzer `localStorage` da ishlaydi (demo/portfolio uchun).
- Progress **foydalanuvchi ID** bo‘yicha alohida saqlanadi.
- Keyinroq **Clerk** yoki **Supabase Auth** ulash mumkin — UI allaqachon tayyor.

## Tekshirish

Deploydan keyin:

1. `/` — landing
2. `/sign-up` — akkaunt ochish
3. `/learn` — darslar
4. Chiqish → qayta kirish → progress saqlanganini tekshiring
