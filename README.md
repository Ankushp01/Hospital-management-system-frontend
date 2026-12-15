# Hospital Management System — Frontend

React 19 + Vite frontend for the CareCure Hospital Management System, integrated with the hardened Express backend using in-memory JWT access tokens, `HttpOnly` refresh cookies, single-flight token refresh, and role-based route protection.

---

## 1. Technology Stack
* **Framework:** React 19, Vite 7
* **Routing:** `react-router-dom` v7 (`createBrowserRouter`)
* **State Management:** Redux Toolkit (`authSlice`)
* **HTTP Client:** Axios with request/response interceptors
* **Forms & Styling:** `react-hook-form`, Tailwind CSS v4, `jspdf`

---

## 2. Authentication & API Integration
* **In-Memory Access Token:** The short-lived JWT access token is kept only in memory (`src/axios/axios.js` + Redux `authSlice`) and never written to `localStorage`.
* **Session Restoration:** On app mount (`src/App.jsx`), `POST /api/v1/auth/refresh` silently restores the session using the `HttpOnly` refresh cookie.
* **Single-Flight Refresh Interceptor:** Concurrent `401` responses share a single in-flight `/auth/refresh` promise to avoid duplicate refresh calls and infinite loops.
* **Role-Based Route Protection:** `src/components/ProtectedRoute.jsx` enforces authentication and role checks for `/appointment`, `/myappointment`, `/prescription`, `/prescriptionByDoctor`, `/profile`, `/dashboard`, and `/admin` (which is restricted to `Admin` user provisioning).

---

## 3. Environment Configuration
Copy `.env.example` to `.env`:
```env
VITE_API_URL=http://localhost:8000/api/v1
```

---

## 4. Local Development, Testing & Build

**Windows PowerShell:**
```powershell
npm ci
Copy-Item .env.example .env
npm run lint
npm test
npm run build
npm run dev
```
