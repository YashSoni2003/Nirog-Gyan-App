# 🩺 Nirog Gyan – Doctor Appointment Booking App

Nirog Gyan is a full-stack doctor appointment booking system that allows users to browse a list of doctors, view detailed profiles, and book appointments. Built with a React frontend and an Express backend, it uses a static JSON file to simulate data — making it perfect for demos and rapid prototyping without database setup.

---

## 📌 Features

- 🔍 Search doctors by name or specialization  
- 👨‍⚕️ View doctor profiles with image, availability, and schedule  
- 📅 Book an appointment by selecting date & time  
- 💡 Toggle between light and dark themes  
- ⚡ Fully responsive design  
- 📁 No database — uses static `doctors.json`

---

## 🛠️ Tools & Libraries Used

### 🔧 Frontend

- **React** with **Vite**
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **React Router DOM** for navigation
- **Context API** for global state (doctor data)
- **Lucide-react** for icons (e.g., theme toggle)

### 🌐 Backend

- **Node.js** and **Express**
- **CORS** for cross-origin support
- **Static JSON file** for simulating data
- Clean controller + route structure for scalability

---

## 🚀 How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/nirog-gyan-app.git
cd nirog-gyan-app
```

### 2. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in another terminal/tab)
cd ../frontend
npm install
```

### 3. Run the Application

```bash
# Start backend
cd backend
npm run dev

# Start frontend
cd ../frontend
npm run dev
```

- 🖥 Frontend: http://localhost:5173  
- 🔌 Backend API: http://localhost:5000/api/doctors

---

## 🔄 Folder Structure

```
nirog-gyan-app/
│
├── frontend/
│   ├── components/          # DoctorCard, NavBar, ThemeToggle, etc.
│   ├── context/             # Global state (DoctorContext)
│   ├── data/                # doctors.json
│   ├── pages/               # Home, BookAppointment, DoctorProfile
│   ├── types/               # TypeScript interfaces
│   └── assets/              # Doctor images
│
├── backend/
│   ├── controllers/         # doctorsController.js
│   ├── routes/              # doctors.js
│   └── server.js            # Entry point
│
└── README.md
```

---

## 📂 API Endpoints

| Method | Route              | Description         |
|--------|--------------------|---------------------|
| GET    | `/api/doctors`     | Get all doctors     |
| GET    | `/api/doctors/:id` | Get doctor by ID    |

---

## 🔍 Challenges Faced & Solutions

- **🧩 Challenge:** Managing data without a database  
  **💡 Solution:** Used a static `doctors.json` file and context API for seamless access in frontend.

- **🖼️ Challenge:** Displaying dynamic images  
  **💡 Solution:** Used a relative path from `public/assets` and ensured `object-cover` and `rounded-full` styling in Tailwind.

- **🎨 Challenge:** Theme toggle implementation  
  **💡 Solution:** Controlled global dark/light mode via `document.documentElement.classList` and a custom toggle button.

- **⚙️ Challenge:** Routing between components  
  **💡 Solution:** React Router was used with dynamic parameters (`/doctor/:id`) for profile view.

---

## 🌱 Improvements with More Time

- 🗃️ Integrate **MongoDB** or **SQLite** for persistent appointments  
- 📩 Add email confirmation using **Nodemailer**  
- 🧑‍💼 Admin panel for doctors to manage schedules  
- 🔐 Add **user authentication** (JWT/Auth0)  
- 📱 Make it PWA (Progressive Web App) with installability  
- 📊 Add analytics (most booked doctors, busiest days)

---



## 📄 .gitignore Suggestions

```
# Node modules
**/node_modules/

# Log files
*.log

# Environment
.env

# Lock files
**/package-lock.json

# OS/system files
.DS_Store
```

---
