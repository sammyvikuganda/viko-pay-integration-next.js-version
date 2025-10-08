# 💸 Viko Pay Integration — Next.js Version

> 🧩 An open-source Next.js integration built to support and contribute to **[Viko Pay](https://www.npmjs.com/package/viko-pay)** — helping developers easily add mobile money payments to their web apps.

Live Repo: [github.com/sammyvikuganda/viko-pay-integration-next.js-version](https://github.com/sammyvikuganda/viko-pay-integration-next.js-version)

---

## 🌍 About This Project

This project was built by **[@sammyvikuganda](https://github.com/sammyvikuganda)** to support **Viko Pay**, a modern SDK for handling mobile money payments in Uganda.  
It demonstrates how to **collect** and **send** money using **Next.js (App Router)** and the official **Viko Pay SDK**.

Perfect for:
- Developers integrating Viko Pay into modern web apps  
- Testing API credentials  
- Learning how Viko Pay's endpoints work in real time  

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/sammyvikuganda/viko-pay-integration-next.js-version.git
cd viko-pay-integration-next.js-version
```

Install dependencies:

```bash
npm install next@latest react@latest react-dom@latest viko-pay
```

---

## 🔐 Environment Variables

Create a `.env.local` file in your project root:

```bash
VIKO_PAY_API_KEY=d73603948256697ce5556c2f2b872ef2
VIKO_PAY_ACCOUNT_NUMBER=VT34286750141
```

> ⚠️ **Important:** Replace these with your own credentials from the [Viko Pay dashboard](https://www.npmjs.com/package/viko-pay).
> Never commit `.env.local` to GitHub.

---

## 🧱 Project Structure

```
app/
 ├─ api/
 │   ├─ collect/
 │   │   └─ route.ts      → /api/collect
 │   └─ send/
 │       └─ route.ts      → /api/send
 ├─ collect-money/
 │   └─ page.tsx          → /collect-money
 ├─ send-money/
 │   └─ page.tsx          → /send-money
 ├─ layout.tsx
 └─ page.tsx              → Dashboard (Home)
```

---

## 💡 How It Works

The app provides a simple dashboard with two actions:

| Action           | Path             | Function                                |
| ---------------- | ---------------- | --------------------------------------- |
| 💰 Collect Money | `/collect-money` | Uses `requestMoney()` from Viko Pay SDK |
| 💸 Send Money    | `/send-money`    | Uses `sendMoney()` from Viko Pay SDK    |

---

## 🧩 Example SDK Usage

```ts
import { requestMoney, sendMoney } from "viko-pay";

const response = await requestMoney({
  apiKey: process.env.VIKO_PAY_API_KEY!,
  accountNumber: process.env.VIKO_PAY_ACCOUNT_NUMBER!,
  phoneNumber: "+256700000000",
  amount: 5000,
  reference: `ref-${Date.now()}`,
  description: "Subscription payment",
});

console.log(response);
```

---

## 🧠 Run Locally

```bash
npm run dev
```

Then open:

* 🏠 Dashboard → [http://localhost:3000](http://localhost:3000)
* 💰 Collect Money → [http://localhost:3000/collect-money](http://localhost:3000/collect-money)
* 💸 Send Money → [http://localhost:3000/send-money](http://localhost:3000/send-money)

---

## ☁️ Deploy to Vercel

You can deploy instantly with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/import)

Add your environment variables (`VIKO_PAY_API_KEY`, `VIKO_PAY_ACCOUNT_NUMBER`) in the **Vercel dashboard** after deployment.

---

## 🧾 License

MIT © [Top developer](https://github.com/sammyvikuganda)

> Built with ❤️ in support of the **Viko Pay** community.
