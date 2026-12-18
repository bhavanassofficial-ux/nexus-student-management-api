# NEXUS – Student Management REST API

A Student Management REST API developed using Node.js, Express.js, and MySQL. This project provides backend functionality to manage student records through CRUD (Create, Read, Update, Delete) operations.

## 🚀 Project Overview

NEXUS Student Management REST API is a backend application designed to manage student information efficiently. It provides RESTful endpoints for registering, retrieving, updating, and deleting student records using a MySQL database.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MySQL
- JavaScript
- Postman
- Git & GitHub

## ✨ Key Features

- Student Registration
- Retrieve All Students
- Retrieve Student by ID
- Update Student Information
- Delete Student Records
- MySQL Database Integration
- RESTful API Architecture
- API Testing using Postman

## 📂 Project Structure

```text
nexus-student-management-api/
│
├── config/
├── controllers/
├── routes/
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd nexus-student-management-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your MySQL database and environment variables.

5. Start the development server:

   ```bash
   npm run dev
   ```

## 🔗 API Endpoints

The following endpoints are planned:

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Register a student |
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| PUT | /api/students/:id | Update student details |
| DELETE | /api/students/:id | Delete a student |

## 🧪 API Testing

The REST API will be tested using Postman to verify database connectivity and the functionality of all CRUD operations.

## 🎯 Project Objective

To develop a functional Student Management REST API while gaining practical experience in backend development, database management, RESTful services, and API testing.

## 👩‍💻 Developer

Developed as part of an internship project.

---

**Project:** NEXUS – Student Management REST API  
**Status:** In Progress
