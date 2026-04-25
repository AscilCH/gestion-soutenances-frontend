<div align="center">

<img src="https://img.shields.io/badge/Angular-v20+-DD0031?style=for-the-badge&logo=angular&logoColor=white" />
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
<img src="https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" />
<img src="https://img.shields.io/badge/Institution-ISIMS_Sfax-003366?style=for-the-badge" />

# 🎓 ISIMS Soutenances — Management System

**The official frontend command center for thesis and project defense administration at ISIMS Sfax.**  
Built with a modern Glassmorphism aesthetic, Angular Standalone Components, and offline resilience baked in.

</div>

---

## 📖 Overview

**ISIMS Soutenances** is a clean, scalable frontend system designed specifically for the **Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)** to manage university thesis and project defenses (*soutenances*).

It is built on **Angular (v20+ Standalone Components)** with **Tailwind CSS**, following a strict separation between UI and business logic — making it maintainable, testable, and extensible.

---

## 🏗️ Architecture

The application is structured around **4 core pillars**:

### 1. 🖼️ Features — The UI Layer
**`src/app/features/`**

Contains isolated, "dumb" presentational components:
- `Dashboard` · `Salles` · `Jurys` · `Soutenances`

> **Rule:** Components never fetch their own data. They only **subscribe to services** and render the UI using HTML + Tailwind CSS.

---

### 2. 🧠 Core — The Brain & Services
**`src/app/core/`**

Contains singleton services responsible for all external communications — this is where **RxJS streams** and **HttpClient** logic live.

---

### 3. 🗺️ Routing — The Air Traffic Controller
**`src/app/app.routes.ts`**

Uses Angular's modern **lazy-loading** pattern (`loadComponent`) so only the code needed for the current screen is ever sent to the browser.

---

### 4. ⚙️ Configuration — The Central Command
**`src/app/core/config/api-routes.config.ts`**

A **single source of truth** for all API endpoints. Switching from a local dev server to a production URL means changing exactly **one file**.

---

## 🔌 Smart Fallback — Offline Resilience

During development, frontends and backends are rarely finished at the same time. To prevent blank screens when the Spring Boot API is unavailable, ISIMS Soutenances implements a **"Smart Fallback"** pattern using RxJS `catchError`.

### How It Works
Component requests data
│
▼
Service pings API
│
┌────┴────┐
│         │
UP        DOWN
│         │
Real data  catchError intercepts crash
flows in   → logs clean warning
→ returns detailed Mock Data

### Code Example

```typescript
getAll(): Observable<any[]> {
  return this.http.get<any[]>(API_ROUTES.SALLES).pipe(
    catchError((error) => {
      // ⚠️ Intercept the crash and serve Mock Data instead
      console.warn('⚠️ API down. Loading Facility Mock Data.');
      return of(this.mockSalles);
    })
  );
}
```

> ✅ The UI team can design and test components **without waiting for the backend** — the app never crashes, never shows a blank screen.

---

## 🚀 Quick Start

### Prerequisites
- Node.js `>=18`
- Angular CLI `>=17`

### Development Server

```bash
ng serve
```

Navigate to **[http://localhost:4200](http://localhost:4200)**.  
The app hot-reloads on every file change.

> 💡 Thanks to the Smart Fallback, the app runs perfectly **even without the Spring Boot backend**.

### Generate a New Feature Component

```bash
ng generate component features/your-component-name
```

### Production Build

```bash
ng build
```

Artifacts are output to the `dist/` directory, fully optimized for performance.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular (Standalone Components, v20+) |
| Styling | Tailwind CSS · Glassmorphism UI |
| Reactivity | RxJS |
| HTTP | Angular HttpClient |
| Architecture | Feature-Core separation · Lazy Loading |
| Institution | ISIMS — Higher Institute of CS & Multimedia, Sfax |

---

## 📁 Project Structure
src/
└── app/
├── features/          # UI components (Dashboard, Salles, Jurys, Soutenances)
├── core/
│   ├── services/      # Singleton services + Smart Fallback logic
│   └── config/
│       └── api-routes.config.ts   # ← Single source of truth for all API endpoints
└── app.routes.ts      # Lazy-loaded routing

---

## 🏛️ Institution

<div align="center">

**Institut Supérieur d'Informatique et de Multimédia de Sfax**  
*Higher Institute of Computer Science and Multimedia of Sfax*  
🇹🇳 Sfax, Tunisia

</div>

---

<div align="center">

Made with ❤️ for ISIMS · Angular · Tailwind · RxJS

</div>
