# 🍽️ Food Donation Management System

A full-stack **MERN-based web application** designed to reduce food wastage by connecting food donors with people in need through an organized and efficient donation management platform.

---

## 📌 Project Overview

The **Food Donation Management System** provides a digital solution to manage surplus food donations from individuals, restaurants, and organizations. The system ensures smooth coordination between **donors, delivery personnel, and administrators**, making the donation process transparent, secure, and efficient.

By automating food donation tracking and delivery assignment, the platform promotes social responsibility and helps ensure excess food reaches the right people on time.

---

## 🎯 Objectives

- Reduce food wastage using technology  
- Simplify the food donation process  
- Enable transparent tracking of donations  
- Implement role-based access for better system management  
- Provide a real-world MERN stack implementation  

---

## 👥 User Roles

- **Donor/User**
  - Register and log in
  - Donate food by providing food details
  - View donation history

- **Delivery Person**
  - View assigned food pickup and delivery orders
  - Manage order status

- **Admin**
  - View all users and donations
  - Monitor overall system activity

---

## ✨ Features

- Role-based authentication and redirection  
- Food donation submission with complete details  
- Donation tracking for users  
- Delivery dashboard for delivery personnel  
- Admin dashboard for monitoring donations  
- Session-based authentication (no JWT)  
- Secure and user-friendly UI  

---

## 🛠️ Technology Stack

### Frontend
- React.js  
- HTML5  
- CSS3  
- JavaScript  

### Backend
- Node.js  
- Express.js  

### Database
- MongoDB  

### Architecture
- MERN Stack  

---

## 🗂️ Database Structure (Sample)

**Donation Collection Fields:**
- `_id`
- `foodname`
- `email`
- `meal`
- `category`
- `quantity`
- `district`
- `address`

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js
- MongoDB
- Git

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Food-donation-management-system.git
   
2.Navigate to the project directory
cd Food-donation-management-system

3.Install backend dependencies
npm install

3.Start MongoDB
Make sure MongoDB is running locally
Default URI: mongodb://localhost:27017/food_donate

5.Start the backend server
npm start

6.Run the frontend
cd client
npm install
npm start

🔐 Authentication

Session-based authentication using sessionStorage

User data is cleared automatically when the browser session ends

Role-based routing ensures secure access

📚 Learning Outcomes

MERN stack integration

REST API development

MongoDB schema design

Role-based authentication

Session management

Real-world problem-solving

🤝 Future Enhancements

Live delivery tracking

Notification system

Food request module for NGOs

Analytics dashboard

Deployment on cloud platform

🧑‍💻 Author

Siddhi Agarwal
B.Tech Computer Science & Engineering
MIT World Peace University, Pune
