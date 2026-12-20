# EduManager — Student Management & KPI Analytics Dashboard

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) web application for managing student academic records, tracking key performance indicators (KPIs), and visualizing department-level analytics.

Built as part of the **Frigga Cloud Labs — Software Developer Intern Technical Assessment**.

---

## 1. Project Overview

**EduManager** provides administrators and academic coordinators with a clean, responsive dashboard to perform full CRUD operations on student records while monitoring academic health in real time.

### Key Features
- **Full-Stack CRUD Management:** Add, view, edit, and delete student records with server-side validation and clean error handling.
- **KPI Summary Cards:** Real-time metrics for Total Students, Average CGPA, Dean's List (≥ 8.5 CGPA), and At-Risk students (< 6.0 CGPA or < 75% attendance).
- **Interactive Analytics:**
  - Bar chart showing **Average CGPA by Department** (CSE, Mechanical, ENTC, IT, Civil).
  - Donut chart showing **Student Status Breakdown** (Active, Graduated, Probation).
- **Search, Filter & Pagination:** Instant search by name, roll number, or email; filter by department or status; paginated student table.
- **Automated Database Seeder:** Populate MongoDB Atlas with realistic sample student records using a single command (`npm run seed`).

---

## 2. Screenshots

### Dashboard & KPI Overview
![EduManager Dashboard](./client/src/screenshots/dashboard.png)

### Department CGPA & Status Analytics
![Analytics Charts](./client/src/screenshots/charts.png)

### Search, Department Filter & Paginated Table
![Student Table & Filters](./client/src/screenshots/table.png)

### Add / Edit Student Modal
![Add Student Modal](./client/src/screenshots/model.png)

---

## 3. Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (Vite), Tailwind CSS, Recharts |
| **Backend** | Node.js, Express.js (MVC Architecture) |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **AI Tooling** | Code0 VS Code Extension |

---

## 4. Architecture & Project Structure

The backend follows a clean **MVC (Model-View-Controller)** pattern with centralized error-handling middleware.

```text
edumanager-mern/
├── client/                          # React + Vite frontend
│   ├── src/
│   │   ├── screenshots/             # UI screenshots for documentation
│   │   │   ├── dashboard.png
│   │   │   ├── charts.png
│   │   │   ├── table.png
│   │   │   └── model.png
│   │   ├── api.js                   # Axios/fetch API helper
│   │   ├── App.jsx                  # Main dashboard layout & CRUD state
│   │   ├── Charts.jsx               # Recharts Bar & Donut visualizations
│   │   └── main.jsx                 # Entry point
│   └── package.json
├── server/                          # Express + MongoDB backend
│   ├── config/
│   │   └── db.js                    # MongoDB Atlas connection
│   ├── controllers/
│   │   └── studentController.js     # CRUD, search, filter & analytics logic
│   ├── middleware/
│   │   └── errorHandler.js          # Centralized error handling
│   ├── models/
│   │   └── Student.js               # Mongoose schema & validation
│   ├── routes/
│   │   └── studentRoutes.js         # REST API route definitions
│   ├── seed.js                      # Database seeding script
│   ├── server.js                    # Express server entry point
│   └── package.json
├── .gitignore
├── package.json
└── README.md
