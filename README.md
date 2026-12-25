<div align="center">

# 🌐 NEON — Global Export & Import

### Multimodal Trade, Supply Chain & Authentication Experience

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=0F172A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Orange_%26_White-F97316?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth_%26_Avatars-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)](https://clerk.com/)
[![React Router](https://img.shields.io/badge/React_Router-v6%2Fv7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)

<p>
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=22&pause=1100&color=F97316&center=true&vCenter=true&width=760&lines=Connecting+Global+Markets+with+Kinetic+Motion;Path-Based+Clerk+Auth+%2B+Instant+Avatar+Onboarding;Sea%2C+Air+%26+Land+Logistics+Built+for+Speed" alt="NEON Animated Tagline" />
</p>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:F97316,50:EA580C,100:0F172A&height=120&section=footer" width="100%" alt="NEON Gradient Wave" />

</div>

---
<h1><b>Project Aim</b></h1>
The aim of NEON — Global Export & Import is to deliver a responsive corporate web showcase for international trade, sourcing, and logistics that pairs an orange-and-white brand identity with route-based authentication and lightweight profile-photo onboarding.

<h3>Working</h3>
<h3>Routing & Layout</h3>

Uses Vite, React, Tailwind CSS, and react-router-dom with / serving the landing sections (Home.jsx) and wildcard routes /login/* and /sign-up/* rendering dedicated authentication views.

Keeps section anchors prefixed with / (such as /#services and /#contact) so navigation from auth pages returns cleanly to the landing page.

<h3>Header & Brand Motion</h3>

Renders Header.jsx with a staggered letter-wave brand animation, sweep underline, pulsing globe badge, Services dropdown, mobile drawer, and a Get a Quote action.

<h3>Clerk Authentication & Photo Onboarding</h3>

Wraps the app in <ClerkProvider> using VITE_CLERK_PUBLISHABLE_KEY and toggles desktop/mobile controls between <SignedOut> (Login link to /login) and <SignedIn> (<UserButton/> plus an Add Photo trigger).

Watches useUser() after sign-in and opens a one-per-session upload modal when !user.hasImage, validating file type (JPG, PNG, WEBP) and size (up to 5 MB) before calling user.setProfileImage({ file }).

<h3>Enquiry & Repository Setup</h3>

Presents product categories, service cards, and a trade enquiry form on the home page, with project files pushed from the inner Vite root while excluding node_modules/ and .env via .gitignore

## ✨ What Makes This Experience Different

Most B2B export-import portals feel static and cold. **NEON** pairs an orange-and-white corporate design system with micro-motion, route-based authentication, and zero-backend profile photo onboarding:

- **Kinetic Brand Header (`Header.jsx`)** — Staggered letter-wave typography (`neonLetterWave`), a continuous light-sweep underline (`neonSweepBar`), stepped tagline motion, and a pulsing globe badge.
- **Dedicated Auth Routes (`/login/*`, `/sign-up/*`)** — Full-page Clerk authentication wired through `react-router-dom`, plus `/` hash-anchor recovery (`/#home`, `/#services`, `/#contact`) so navigation never strands users off-page.
- **First-Login Avatar Prompt** — Uses `useUser()` and `user.setProfileImage({ file })` to trigger a one-per-session photo upload modal when a newly signed-up user has no custom avatar (`!user.hasImage`), with client-side type (JPG, PNG, WEBP) and size (5 MB) validation.
- **Responsive Drawer & Account Controls** — Synchronized desktop and mobile navigation with `SignedOut` / `SignedIn` states, an on-demand **Add Photo** trigger, and Clerk's `<UserButton showName />`.

---

<h1>step to run</h1>

<p>
  <br>
1) go to folder and type : cd C:\Users\prata\Downloads\neon-corporate-website\neon-corporate-website
<br>npm install</br></br>

2)Remove-Item -Recurse -Force node_modules\.vite -ErrorAction SilentlyContinue
npm run dev -- --force
  
</p>

## 🧭 User Journey Flow
<br><h1>
  OutPut ScreenShot</h1></br>
  <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/42f97d5c-9bdf-479f-bedb-0f01b53f826d" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/588e309f-6162-4dff-bc0d-e97a727c298c" />
  <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/6641e5eb-ba4f-4194-b774-4300f957b5b3" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/66928fe5-3f25-45bb-b3f8-1c9a644e2699" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e3af9eb6-aa6f-45bc-a01d-979036e231ef" />


  

    
