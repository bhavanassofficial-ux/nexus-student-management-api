# NEXUS Student Management API

A Student Management REST API built using Node.js, Express.js, and MySQL.

This project allows users to register students, view student records, update student information, and delete records through REST API endpoints.

## Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- JavaScript

## Features

- Register new students
- Retrieve all student records
- Update existing student details
- Delete student records
- Validate required fields
- Prevent duplicate email registrations
- Handle invalid student IDs
- Connect to a MySQL database

## Project Structure

```text
nexus-student-management-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/bhavanassofficial-ux/nexus-student-management-api 
```

### 2. Navigate to the project folder

```bash
cd nexus-student-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

Add the following:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=nexus_student_db
DB_PORT=3306
```

Replace `your_mysql_password` with your own MySQL password.

###  5. Create the database and students table

Execute the following SQL commands in MySQL Workbench.

**Create the database:**

```sql
CREATE DATABASE nexus_student_db;
```

**Select the database:**

```sql
USE nexus_student_db;
```

**Create the students table:**

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    course VARCHAR(100),
    department VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 6. Start the server

```bash
node server.js
```

The API will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| POST | /api/students | Register a student |
| PUT | /api/students/:id | Update student details |
| DELETE | /api/students/:id | Delete a student |

## API Testing

All API endpoints were tested using Postman.

## What I Learned

Through this project, I gained practical experience in building REST APIs, working with Express.js, connecting Node.js to MySQL, implementing CRUD operations, and testing API requests using Postman.

## Project Status

Completed
