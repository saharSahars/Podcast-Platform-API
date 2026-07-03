<<<<<<< HEAD

# 🎙️ Podcast Platform API

## 📌 Description

Final Node.js backend project for managing:

- Users  
- Podcasts  
- Episodes  

### Additional Features

- JWT Authentication  
- JWT Authorization Middleware  
- Password Encryption (bcrypt)  
- Global Request Validation Middleware  
- Global Error Handling Middleware  
- Logging System (Winston)  
- **MSSQL Database**  
- Sequelize ORM  
- Sequelize Associations  
- Layered Architecture (DAL Pattern)  
- **External API Integration (Axios)**  

---

## 🛠️ Technologies

- Node.js  
- Express.js  
- MSSQL (SQL Server)  
- Sequelize  
- Axios  
- JWT  
- bcrypt  
- Winston  
- dotenv  
- CORS  
- nodemon  

---

## 📁 Project Structure

```text
FINALPR/
├── .env
├── app.js
├── package-lock.json
├── package.json
├── README.md
├── server.js
│
├── config/
│   └── index.js
│
├── controller/
│   ├── episode.controller.js
│   ├── podcast.controller.js
│   ├── user.auth.controller.js
│   └── user.info.controller.js
│
├── dal/
│   ├── episodeDal.js
│   ├── podcastDal.js
│   └── userDal.js
│
├── database/
│   ├── CreateAndInsertDatabase.cs
│   └── db.js
│
├── logs/
│
├── middleware/
│   ├── error.middleware.js
│   └── reqValidbody.js
│
├── models/
│   ├── episode.js
│   ├── podcast.js
│   └── user.js
│
├── routes/
│   ├── episode.routes.js
│   ├── index.js
│   ├── podcast.routes.js
│   ├── user.auth.routes.js
│   └── user.info.routes.js
│
└── services/
    ├── episode.services.js
    ├── podcast.services.js
    ├── user.auth.services.js
    └── user.info.services.js
```

---

## 🧱 Project Architecture

```
Routes
↓
Controllers
↓
Services
↓
DAL
↓
MSSQL Database
```

---

## 🧩 Middleware

### Request Validation Middleware  
Ensures incoming requests contain valid and required data.

### Error Handling Middleware  
Handles errors globally and returns consistent responses.

### JWT Authentication Middleware  
Protects secured routes by validating tokens and attaching user data to the request.

---

## 🔗 Sequelize Associations

- User hasMany Podcasts  
- Podcast belongsTo User  
- Podcast hasMany Episodes  
- Episode belongsTo Podcast  

---

## 🗄️ MSSQL Configuration

Before running the project:

1. Install SQL Server  
2. Ensure SQL Server service is running  
3. Open SSMS or Azure Data Studio  
4. Connect to:

```text
localhost
```

---

## 🛠️ Database Setup #1 — C# Script

Inside:

```text
database/CreateAndInsertDatabase.cs
```

This script will:

- Create the database  
- Create all tables  
- Create foreign keys  
- Insert sample data  

### ▶️ How to Run

1. Open **Visual Studio Code**  
2. Install the **C# extension**  
3. Open the folder `database/`  
4. Run **CreateAndInsertDatabase.cs**  
5. Database + sample data will be created automatically  

---

## 🛠️ Database Setup #2 — Environment Variables

Create `.env`:

```env
DB_HOST=localhost
DB_PORT=1433
DB_USER=YourSQLUser
DB_PASS=YourSQLPassword
DB_NAME=YourDatabaseName

DIALECT=mssql

JWT_SECRET=YourSecretKey

PORT=2001
```

---

## 🌐 External API Integration (Axios)

The project uses **axios** to fetch external podcast ideas.

### Example

```js
import axios from "axios";

export default {
  getExternalIdea: async () => {
    try {
      const response = await axios.get("https://api.adviceslip.com/advice");
      return response.data.slip.advice;
    } catch (error) {
      throw new Error("Failed to fetch advice from external API");
    }
  }
};
```

---

## 📦 Installation

Install dependencies:

```bash
npm install
```

---

## 🚀 Run Project

### Development Mode (nodemon)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server URL:

```text
http://localhost:2001
```

---

## 🔐 Authentication Notice

Sample users inserted by the C# script **cannot be used for login** because passwords are not hashed.

To test authentication:

1. Run the server  
2. Register a new user  
3. Login with the new account  

### Register Example

```http
POST http://localhost:2001/database/users/auth/register
```

```json
{
  "userName": "Sahar",
  "userPassword": "123456",
  "userEmail": "sahar@gmail.com"
}
```

### Login Example

```http
POST http://localhost:2001/database/users/auth/login
```

```json
{
  "userEmail": "sahar@gmail.com",
  "userPassword": "123456"
}
```

---

## 📚 API Modules

### Authentication  
- Register  
- Login  
- Logout  
- Update Password  
- Reset Password  

### Users  
- Get All Users  
- Get User by ID  
- Update User  
- Delete User  

### Podcasts  
- Get All Podcasts  
- Get Podcast by ID  
- Get Podcast Ideas  
- Create Podcast  
- Update Podcast  
- Delete Podcast  

### Episodes  
- Get All Episodes  
- Get Episode by ID  
- Create Episode  
- Update Episode  
- Delete Episode  

---

## 👤 Author

**Sahar**

---
=======
# Podcast-Platform-API
A Node.js backend API built with Express and Sequelize (MSSQL) for managing users, podcasts, and episodes. Includes JWT authentication, bcrypt hashing, Winston logging, Axios external API integration, and a C# script for database creation. Supports nodemon development mode.
>>>>>>> 04d68f0edc40bd1430906da6ef080f4fd1bb68d2
