# Student Management System

A simple **Student Management System** built using **Node.js, Express.js, EJS, and MVC Architecture**. This project performs CRUD (Create, Read, Update, Delete) operations using an in-memory array (`data.js`).

## 🚀 Features

- View all students
- Add a new student
- View student details
- Edit student information
- Delete a student
- Dynamic Routes (`req.params`)
- Form Handling (`req.body`)
- MVC Architecture
- Express Router
- EJS Templates

## 🛠️ Tech Stack

- Node.js
- Express.js
- EJS
- JavaScript
- HTML
- CSS

## 📁 Project Structure

```text
student-management/
│
├── app.js
├── controllers/
│   └── studentController.js
├── models/
│   └── data.js
├── routes/
│   └── studentRoutes.js
├── views/
│   ├── students.ejs
│   ├── student.ejs
│   ├── addStudent.ejs
│   └── editStudent.ejs
├── public/
├── package.json
└── README.md
```

## ⚙️ Installation

```bash
git clone <repository-url>
cd student-management
npm install express ejs
node app.js
```

## 🌐 Run

Open in browser:

```text
http://localhost:3000/students
```

## 📌 Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /students | View all students |
| GET | /students/add | Add student form |
| POST | /students/add | Save new student |
| GET | /students/:id | Student details |
| GET | /students/edit/:id | Edit student form |
| POST | /students/edit/:id | Update student |
| POST | /students/delete/:id | Delete student |

## 📚 Concepts Used

- Express Server
- Express Router
- MVC Architecture
- Controllers
- Models
- Routes
- EJS
- req.params
- req.body
- res.render()
- res.redirect()
- CRUD Operations

## 🚀 Future Improvements

- Integrate MySQL
- Search Students
- Form Validation
- Authentication
- Better UI

## 👨‍💻 Author

**Atul Patel**
