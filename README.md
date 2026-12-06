# RAK TECH - Developer Job & Application Tracker

SW 302 Course Project: A web application for university students and junior software engineers to track job applications, interviews, offers, and expected salaries in EGP.

The repository contains:
- **Phase 2 (Root folder)**: Static HTML5 + Tailwind CSS prototype (8 pages).
- **Phase 3 (`/frontend`)**: Full React + Vite + Tailwind CSS application with routing, state management, form validation, localStorage persistence, and Recharts visualizations.

---

## React Features Implemented (Phase 3)

- **Client-Side Routing (`react-router-dom`)**: Navigation between all pages without reloading, active link highlighting using `NavLink`, dynamic detail route (`/jobs/:id`), edit route (`/edit-job/:id`), and a 404 Not Found page (`path="*"`).
- **State and Persistence (`useState`, `useEffect`, `localStorage`)**: Mock data is loaded from `src/data/jobs.json` into state on mount and saved in `localStorage` so added, edited, and deleted items stay after page refresh.
- **Interactive Job Board**: Real-time search by title, company, location, or skill; filter by category and stage; sort by date, salary, or company; add, edit, and delete applications with a confirmation modal.
- **Live Dashboard Charts (`recharts`)**: Summary counter cards plus a Monthly Applications Bar Chart and a Stage Breakdown Pie Chart that update automatically when applications are added, edited, deleted, or moved.
- **Pipeline Kanban Board**: Organizes applications by stage (Saved, Applied, Interviewing, Offer, Rejected) with an option to change a job's stage directly.
- **Controlled Forms & Client-Side Validation**: Login, Register, and Add/Edit Application forms use controlled inputs with field-level error messages (required fields, email format, password length, and matching passwords on Register).
- **Simulated Authentication**: Users can register a new account (saved in `localStorage`), log in with their email and password, and stay signed in after refreshing the page.
- **Responsive Design**: Works on desktop and mobile screens using Tailwind CSS utility classes and a collapsible mobile menu in the navbar.

---

## Folder and Component Structure (`/frontend`)

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── jobs.json
    ├── components/
    │   ├── Button.jsx
    │   ├── DataCard.jsx
    │   ├── Footer.jsx
    │   ├── InputField.jsx
    │   ├── Modal.jsx
    │   ├── Navbar.jsx
    │   └── StatCard.jsx
    └── pages/
        ├── Dashboard.jsx
        ├── Home.jsx
        ├── JobDetails.jsx
        ├── JobForm.jsx
        ├── Jobs.jsx
        ├── Login.jsx
        ├── NotFound.jsx
        ├── Pipeline.jsx
        ├── ProfileSettings.jsx
        └── Register.jsx
```

---

## How to Run the React App (Phase 3)

1. Open a terminal and go into the `frontend` folder:
```bash
cd frontend
```

2. Install the packages:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. To create a production build:
```bash
npm run build
```

---

## Phase 2 Static Prototype (Root Folder)

The original Phase 2 static HTML files are still in the root folder (`index.html`, `dashboard.html`, `jobs.html`, `job-details.html`, `add-application.html`, `pipeline.html`, `profile-settings.html`, `auth.html`) and can be opened directly in a browser.
