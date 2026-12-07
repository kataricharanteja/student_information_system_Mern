# Student Information System (MERN Stack)

A beginner-friendly Student Information System built using the MERN stack. This application provides separate Admin and Student dashboards with role-based access control.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML & CSS
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication**
- JSON Web Token (JWT)
- bcryptjs for password hashing

## Features

### Admin Dashboard
- Admin login with username and password.
- View total number of students.
- Add new student records.
- View all student details.
- Update student information.
- Delete student records.
- Manage student information from a dashboard.

### Student Dashboard
- Student login.
- View personal profile.
- View student ID / Roll Number.
- View name and email.
- View course details.
- View grades and attendance.
- Students can only view their own information.

### Security
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Protected routes for Admin and Student.
- Passwords are not stored as plain text.

## Project Structure

```text
Project1SIS/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── studentController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.css
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:
- Node.js
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/kataricharanteja/student_information_system_Mern.git
```

```bash
cd student_information_system_Mern
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Create Demo Admin

If the project includes the `seeAdmin.js` script, run:

```bash
node seeAdmin.js
```

This creates the demo admin account if it does not already exist.

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Demo Admin Credentials

Use these credentials to access the Admin Dashboard, provided the demo admin account has been created and its password has not been changed.

| Field | Credentials |
|---|---|
| Role | Admin |
| Username | `admin` |
| Password | `Admin@123` |

**Note:** These are demo credentials for project evaluation only. Change the password before using the application in a real environment.

## Application Workflow

1. Admin logs into the application.
2. Admin opens the dashboard.
3. Admin adds student details and login credentials.
4. Students log in using their individual credentials.
5. Students can view their own academic and personal information.
6. Admin can update or delete student records.

## Future Enhancements

- Student profile photo upload.
- Download student reports.
- Attendance management.
- Improved dashboard analytics.
- Password reset functionality.

## Author

**Charan Teja**

GitHub: [kataricharanteja](https://github.com/kataricharanteja)

## GitHub Repository

[Student Information System - MERN Stack](https://github.com/kataricharanteja/student_information_system_Mern)
