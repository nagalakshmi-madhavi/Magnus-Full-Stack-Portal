# Magnus Full-Stack Portal (JALA Technologies Task)

Focused full-stack implementation of **Magnus** (`http://magnus.jalatechnologies.com`) covering **Login**, **Employee CRUD Operations**, and all **11 More Menu Options**.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Lucide Icons
- **Backend:** Node.js, Express, Zod validation, Multer (image uploads), JWT & bcryptjs
- **Database:** SQLite with Prisma ORM

## Demo Credentials
- **Email:** `training@jalaacademy.com`
- **Password:** `jobprogram`

## Implemented Features
### 1. Employee CRUD Operations
- **Create:** First/Last Name, Email, Mobile, DOB, Gender, Address, dependent **Country → City** dropdown (with custom `Other City` input), multi-select **Skills**
- **Read / Search:** Search by Name/Email/Mobile, filter by Country & Skill, column sorting, server-side pagination
- **Update:** Edit employee form with validation & unique email check
- **Delete:** Confirmation modal with instant table refresh

### 2. More Menu (All 11 Options)
1. Multiple Tabs
2. Menu (Single Menus & Sub Menus)
3. Autocomplete (Single & Multiple Values — backed by `/api/more/tags`)
4. Collapsible Content (Single & Multiple Collapse)
5. Images (Upload, Gallery & Delete — Multer + SQLite)
6. Slider
7. Tooltips
8. Popups (Alert, Confirm, Prompt, In-Window Modal & Popup Windows)
9. Links & HTTP Status Codes (`200`, `301`, `404`, `500`)
10. CSS Properties (Links, Labels, Buttons, Alerts, Progress Bars)
11. iFrames

## Quick Start
### Backend
```bash
cd backend
npm install
npm run db:setup
npm run dev        # http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```
