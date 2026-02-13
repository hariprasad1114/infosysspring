# 🚢 Maritime Management System (Milestone 1)

A comprehensive full-stack application for managing maritime operations, including users, vessels, and ports.

## 🌟 Project Overview

This system is designed to streamline maritime logistics by providing a centralized platform for:
- **User Management**: Role-based access control (Admin, Analyst, Operator).
- **Vessel Tracking**: Managing ship details, types, capacities, and status (Active/Maintenance).
- **Port Management**: Maintain database of global ports with geolocation and capacity.
- **Security**: Robust JWT-based authentication.

## 🛠️ Technology Stack

### Backend
- **Framework**: Django 5.0 + Django REST Framework (DRF)
- **Database**: SQLite (Development)
- **Authentication**: JWT (JSON Web Tokens)
- **Language**: Python 3.10+

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS v3
- **Routing**: React Router v6
- **State Management**: Context API (AuthContext)
- **HTTP Client**: Axios

---

## 🚀 Getting Started (From Scratch)

Follow these instructions to set up the project on a fresh machine.

### Prerequisites
- Python 3.10 or higher
- Node.js 18 or higher

### 1️⃣ Backend Setup (Django)

Open a terminal in the root folder (`infosysspring/`) and run:

```powershell
# 1. Navigate to backend folder
cd backend

# 2. Create virtual environment
python -m venv venv

# 3. Activate virtual environment
.\venv\Scripts\Activate.ps1

# 4. Install dependencies
pip install -r requirements.txt
# If requirements.txt is missing, run:
# pip install django djangorestframework djangorestframework-simplejwt django-cors-headers

# 5. Apply database migrations
python manage.py migrate

# 6. Populate test data (Users, Vessels, Ports)
python manage.py populate_test_data

# 7. Start the server
python manage.py runserver
```
*Backend will run at: `http://localhost:8000/admin`*

### 2️⃣ Frontend Setup (React)

Open a **new terminal** in the root folder (`infosysspring/`) and run:

```powershell
# 1. Navigate to frontend folder
cd frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```
*Frontend will run at: `http://localhost:5173` (or 5174 if port is busy)*

---

## 🔑 Login Credentials

The database is pre-populated with these user accounts. You can use them to log in immediately:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Operator** | `operator@maritime.com` | `password123` | **Standard**: Can view vessels and ports |
| **Analyst** | `analyst@maritime.com` | `password123` | **Read-Only**: Access to data and reports |
| **Admin** | `admin@maritime.com` | `password123` | **Full Access**: Manage users and system settings |

> **Tip:** You can also register a new account via the "Sign Up" page.

---

## 🔌 API Endpoints

The backend provides the following REST API endpoints:

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login and get JWT tokens
- `GET /api/auth/profile/` - Get current user profile (Protected)

### Resources (Protected)
- `GET /api/vessels/` - List all vessels
- `POST /api/vessels/` - Create a vessel
- `GET /api/ports/` - List all ports
- `POST /api/ports/` - Create a port

---

## 📂 Project Structure

```
infosysspring/
├── backend/                # Django Project
│   ├── maritime_project/   # Project settings
│   ├── users/              # User management app
│   ├── vessels/            # Vessel management app
│   ├── ports/              # Port management app
│   └── manage.py           # Django CLI
│
├── frontend/               # React Project
│   ├── src/
│   │   ├── services/       # API calls (Axios)
│   │   ├── context/        # Auth state management
│   │   ├── pages/          # Login, Register, Profile
│   │   └── App.jsx         # Main routing
│   └── package.json        # Dependencies
│
└── README.md               # This file
```

## 🎨 Design Reference
Figma designs and color palettes are documented in `figma_design.md`.

---

## ❓ Troubleshooting

**Q: Login fails with "Network Error"**
- Ensure backend is running.
- Check browser console (F12) for CORS errors.
- Verify `CORS_ALLOWED_ORIGINS` in `backend/maritime_project/settings.py` matches your frontend URL.

**Q: "Component not found" error**
- Ensure you have installed all frontend dependencies with `npm install`.

**Q: Database errors**
- Delete `db.sqlite3` in the backend folder and run `python manage.py migrate` and `python manage.py populate_test_data` again to reset.
