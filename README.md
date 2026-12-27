# Student Dashboard

A React application for registering student details with form validation and viewing submitted student records, persisted in `localStorage`.

**Live Demo:** [student-dashboard-pearl.vercel.app](https://student-dashboard-pearl.vercel.app/)

---

## Features

- **Student Registration Form (`/`)** — Collects Username, Registration Number, Email Address, and Department with client-side validation via `react-hook-form`.
- **Registered Students View (`/students`)** — Displays all saved student records in a clean card layout.
- **Persistent Storage** — Automatically saves and loads student entries using browser `localStorage`.
- **Client-Side Routing** — Seamless navigation between the registration form and student directory using `react-router-dom`.
- **Responsive UI** — Styled with Tailwind CSS v4.

---

## Tech Stack

- **Frontend:** React 19, Vite
- **Routing:** React Router v7 (`react-router-dom`)
- **Forms & Validation:** React Hook Form (`react-hook-form`)
- **Styling:** Tailwind CSS v4
- **Storage:** Browser `localStorage`

---

## Project Structure

```text
student-dashboard/
├── src/
│   ├── Components/
│   │   └── Navbar.jsx         # Navigation bar
│   ├── Pages/
│   │   ├── FormPage.jsx       # Student registration form
│   │   └── StudentsPage.jsx   # Registered students list
│   ├── App.jsx                # Route definitions
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadhozaif/student-dashboard.git
   cd student-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. Open the local Vite URL (usually `http://localhost:5173`) in your browser.
