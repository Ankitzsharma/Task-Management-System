# 📝 Task Management System

A production-ready Task Management System With a Fully Functional Implementation of CRUD Functionality 
This project features a secure Node.js/Express backend and a responsive Next.js frontend.

## ✅ Assignment Compliance Checklist

This project fulfills all mandatory requirements:

### 1. Backend API (Node.js + TypeScript)
- **Authentication**:
  - [x] Login, Registration, Logout.
  - [x] JWT Access Token (15m) & Refresh Token (7d).
  - [x] HttpOnly Cookies for Refresh Token security.
  - [x] `bcrypt` password hashing.
- **Task Management**:
  - [x] Full CRUD (Create, Read, Update, Delete).
  - [x] **Ownership**: Users can only manage their own tasks.
  - [x] **Pagination**: `GET /tasks?page=1&limit=10`.
  - [x] **Filtering**: `GET /tasks?status=PENDING`.
  - [x] **Search**: `GET /tasks?search=keyword`.
  - [x] **Toggle**: Dedicated endpoint for status toggling.
- **Technical**:
  - [x] 100% TypeScript.
  - [x] Prisma ORM with SQLite.
  - [x] Standard HTTP Status Codes (400, 401, 404, 500).

### 2. Web Frontend (Next.js + TypeScript)
- **UI/UX**:
  - [x] Responsive Design (Desktop & Mobile).
  - [x] Toast Notifications for all actions.
- **Features**:
  - [x] Login & Registration Pages.
  - [x] Dashboard with Search, Filter, and Pagination.
  - [x] Add/Edit Task Modals.
  - [x] Delete & Status Toggle actions.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### 1. Installation

**Backend:**
```bash
cd backend
npm install
npx prisma generate
npx prisma db push
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Running the Project

Run both terminals simultaneously:

**Terminal 1 (Backend - Port 4000):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend - Port 3000):**
```bash
cd frontend
npm run dev
```

Access the app at: **[http://localhost:3000](http://localhost:3000)**

---

## 📖 API Documentation

### Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Login and receive Access/Refresh tokens |
| `POST` | `/auth/refresh` | Exchange Refresh Token for new Access Token |
| `POST` | `/auth/logout` | Revoke tokens and logout |

### Tasks
*All task endpoints are protected and scoped to the logged-in user.*

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/tasks` | Fetch tasks (Supports `page`, `limit`, `status`, `search`) |
| `POST` | `/tasks` | Create a new task |
| `GET` | `/tasks/:id` | Get details of a specific task |
| `PATCH` | `/tasks/:id` | Update task details |
| `DELETE` | `/tasks/:id` | Delete a task |
| `PATCH` | `/tasks/:id/toggle` | Toggle status (PENDING ↔ COMPLETED) |

### Error Handling
The API returns standard HTTP status codes:
- **200/201**: Success
- **400**: Bad Request (Validation Error)
- **401**: Unauthorized (Invalid/Missing Token)
- **404**: Not Found (Task does not exist or belongs to another user)
- **500**: Internal Server Error

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, TypeScript, Prisma (SQLite), Zod, JSON Web Token (JWT), bcryptjs.
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Axios, React Hook Form, Sonner (Toasts).

---

**Thank You
