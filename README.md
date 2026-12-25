# NEON — International Corporate Export & Import Homepage

Single-page, responsive corporate homepage for **NEON**, built for the Klanvision Full-Stack Developer Internship Assignment. Implements all **17 mandatory homepage sections** in exact order using the orange-and-white corporate design system.

## Color System
- Primary Orange: `#F36B21`
- Secondary Orange: `#E85D04`
- Light Orange: `#FFF1E8`
- White: `#FFFFFF`
- Off White: `#FAFAFA`
- Dark Navy: `#172B45`
- Primary Text: `#263445`
- Secondary Text: `#667085`
- Border: `#E7E9ED`

## Setup & Running Locally

### 1. Frontend (React + Vite + Tailwind CSS)
```bash
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

### 2. Backend (Node.js + Express + MongoDB)
```bash
cd server
npm install
cp ../.env.example .env
node server.js
```
The API server listens on `http://localhost:5000`. If `MONGODB_URI` is not set in `.env`, the API cleanly responds in **demonstration mode** without pretending data is stored.

## Notes
- No fabricated addresses, phone numbers, certifications, client testimonials, or shipment statistics are included.
- Replace placeholders in `src/utils/siteConfig.js` before production deployment.
