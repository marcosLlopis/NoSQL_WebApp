# 📚 NoSQL Web Application – Course Management

_A full-stack web application for managing courses, developed as part of the course **FILS-M-A1-S1: Technologies for Big Data Analysis (Seria E - 2025)**._


## 1. Introduction
This project consists of developing a full-stack web application to manage course information using a NoSQL database. The purpose is to implement a cloud-based CRUD (Create, Read, Update, Delete) system that demonstrates the practical use of NoSQL technologies in modern web development.

---

## Technologies Used

- **Frontend**: React, React Router, Bootstrap, Axios  
- **Backend**: Node.js, Express.js, Mongoose  
- **Database**: MongoDB Atlas (cloud)  
- **Tools**: Visual Studio Code, Git, GitHub, Postman (optional)

---



## 2. Theoretical Background

### 2.1 What Are NoSQL Databases?
NoSQL databases are non-relational data stores designed to handle large volumes of unstructured or semi-structured data. Unlike traditional SQL databases, they do not use fixed table schemas and are optimized for performance, scalability, and flexibility.

### 2.2 Why MongoDB?
MongoDB is a document-oriented NoSQL database that stores data in flexible, JSON-like documents. It was chosen for this project due to:
- Easy integration with Node.js via Mongoose
- Flexible schema design
- Cloud-hosted availability via MongoDB Atlas
- Suitable for fast development cycles and dynamic content

### 2.3 SQL vs. NoSQL

| Feature         | SQL (Relational)            | NoSQL (MongoDB)            |
|----------------|-----------------------------|----------------------------|
| Schema         | Fixed, pre-defined          | Dynamic, flexible          |
| Relationships  | Table joins                 | Embedded documents         |
| Scaling        | Vertical                    | Horizontal (sharding)      |
| Query Language | SQL                         | JSON-like queries          |

---

## 3. Technology Stack

### Frontend
- **React**: For building UI components
- **React Router**: For client-side navigation
- **Axios**: To perform HTTP requests
- **Bootstrap**: For styling the user interface

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web framework for building RESTful APIs
- **Mongoose**: ODM (Object Data Modeling) tool to interface with MongoDB

### Database
- **MongoDB Atlas**: Cloud-hosted NoSQL database solution

---

## 4. Development Process

### 4.1 MongoDB Atlas Setup
- Registered at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Created a new project and cluster
- Whitelisted local IP address
- Created database user with access credentials
- Connection URI generated for application use

### 4.2 Backend Development
- Initialized project with `npm init`
- Installed dependencies: `express`, `mongoose`, `cors`, `dotenv`
- Created API endpoints for courses:
  - `GET /api/courses` – list all courses
  - `POST /api/courses` – add a new course
  - `PUT /api/courses/:id` – update existing course
  - `DELETE /api/courses/:id` – remove a course
- Connected to MongoDB Atlas using `MONGODB_URI` from `.env` file

### 4.3 Frontend Development
- Initialized React app with `create-react-app`
- Created components:
  - `CoursesList` – displays list of courses
  - `AddCourse` – form to create a course
  - `Course` – view or edit course details
- Used Axios to consume backend API
- Used React Router for navigation between components

---

## 5. Testing and Results

### 5.1 Adding a Course (Frontend)
![Interface](image.png)
![Add Course Form](image-1.png)
![Removing](image-3.png)
_User fills out the form with course data and clicks "Submit"._

### 5.2 Viewing Course List
![Course List Page](image-2.png) 
_The list dynamically displays all courses stored in MongoDB._

### 5.3 Verifying Data in MongoDB Atlas
![MongoDB Atlas View](image-4.png)
_The document appears in the online database after insertion._

### 5.4 Backend
![Course list in backend](image-5.png)
---

## 6. Challenges Faced

- Solving React errors related to OpenSSL compatibility in Node.js
- Troubleshooting MongoDB connection using `.env`
- CORS handling between backend and frontend
- Ensuring `react-router-dom` is properly configured

---

## 7. Conclusion

This project demonstrated how to build a fully functional web application using a NoSQL database. It reinforced concepts related to cloud deployment, API development, and modern JavaScript frameworks. Working with MongoDB Atlas showed the power and flexibility of NoSQL solutions in handling dynamic and schema-less data.

The experience strengthened my skills in full-stack development and provided valuable insight into the use of technologies like React, Express, and MongoDB in real-world scenarios.

---

## 8. References

- MongoDB Docs: https://www.mongodb.com/docs/
- React Docs: https://reactjs.org/
- Express Docs: https://expressjs.com/
- Mongoose Docs: https://mongoosejs.com/
- Course Material: Lecture #4 – Data Objects and Real World Implementations





