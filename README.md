# 🧠 MERN Authentication App (JWT + MongoDB + React)

A complete **MERN stack authentication system** built with  
**MongoDB, Express, React, and Node.js**, using **JWT (JSON Web Tokens)** for secure login and protected routes.

---

## 🚀 Features

✅ User Registration (Signup)  
✅ Secure Login with JWT  
✅ Password hashing using bcrypt  
✅ Protected routes with middleware  
✅ Environment-based configuration  
✅ React frontend with nice HTML/CSS  
✅ Works with both **local MongoDB** and **MongoDB Atlas**

---

## 📂 Project Folder Structure

```
mern-auth/
├── server/     # Backend - Node.js, Express, MongoDB
└── client/     # Frontend - React App
```

---

# ⚙️ Backend Setup (`/server`)

### 🧱 Step 1: Initialize & install dependencies

```bash
cd server
npm init -y
npm i express mongoose bcryptjs jsonwebtoken dotenv cors
npm i -D nodemon
```

---

### 📁 Folder Structure

```
server/
├─ server.js
├─ .env
├─ config/
│  └─ db.js
├─ models/
│  └─ User.js
├─ middleware/
│  └─ auth.js
└─ routes/
   └─ auth.js
```

---

### 🧾 Step 2: Update `package.json`

```json
{
  "name": "server",
  "type": "module",
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}
```

---

### 🗝️ Step 3: Environment Variables (`.env`)

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/TaskDB
JWT_SECRET=987654321
JWT_EXPIRES_IN=1h
CLIENT_ORIGIN=http://localhost:3001
```

---

### 🧩 Step 4: Start the Server

```bash
npm run dev
```

---

# 🎨 Frontend Setup (`/client`)

### 🧱 Step 1: Create React App & install dependencies

```bash
cd ../client
npx create-react-app .
npm i axios react-router-dom
```

---

### 📁 Folder Structure

```
client/
├─ src/
│  ├─ App.js
│  ├─ App.css
│  ├─ index.js
│  ├─ api.js
│  ├─ components/
│  │  └─ ProtectedRoute.js
│  └─ pages/
│     ├─ Login.js
│     ├─ Signup.js
│     └─ Home.js
```

---

### ▶️ Step 2: Start the React App

```bash
npm start
```

---

# 🔐 Authentication Flow

1️⃣ **User Signup** → POST `/api/auth/signup`  
2️⃣ **User Login** → POST `/api/auth/login`  
3️⃣ **Frontend stores token** → localStorage  
4️⃣ **Protected route access** → JWT verified by middleware

---

# 🧩 Scripts Summary

| Command | Location | Description |
|----------|-----------|-------------|
| `npm run dev` | `/server` | Starts backend with **nodemon** |
| `npm start` | `/client` | Starts React frontend |
| `npm run build` | `/client` | Builds production-ready React app |

---

# ⚙️ Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React (Create React App) |
| **Routing** | React Router DOM |
| **Backend** | Node.js + Express |
| **Database** | MongoDB (Mongoose) |
| **Auth** | JWT (jsonwebtoken) |
| **Password Security** | bcryptjs |
| **Env Management** | dotenv |
| **CORS** | For cross-origin API access |

---

# 🧰 Common Issues & Fixes

| Issue | Cause | Fix |
|-------|--------|-----|
| `react-scripts not found` | Missing dependency | Run `npm install react-scripts@5.0.1` |
| `MongoDB connection error` | Mongo not running | Run `sudo systemctl start mongod` |
| `CORS error` | Wrong origin | Check `CLIENT_ORIGIN` in `.env` |
| `401 Unauthorized` | Missing/invalid token | Verify JWT and `localStorage` |
| `Port already in use` | Backend using 3000 | Run React on 3001 or change backend port |

---

# 🧾 Example API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|-----------|--------------|---------------|
| `POST` | `/api/auth/signup` | Register new user | ❌ No |
| `POST` | `/api/auth/login` | Login user | ❌ No |
| `GET` | `/api/auth/me` | Fetch current user info | ✅ Yes |

---

# 🧠 Future Improvements

✅ Role-based access (admin/user)  
✅ HttpOnly cookie-based JWT  
✅ Password reset & email verification  
✅ Deployment with MongoDB Atlas  
✅ Docker containerization  

---

# 🥳 Done!

Your MERN Auth app is now ready!  
Signup, login, and enjoy protected routes securely with JWT.  

**Prathvi V Shetty** 
**NMAMIT ISE MERN Task Project**   
For learning and demonstration purposes.


---

# 🧰 How to Run This Project Locally (For GitHub Users)

Follow these steps to **clone**, **install**, and **run** this MERN Authentication project on your own system.

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

> 🔁 Replace `<your-username>` and `<your-repo-name>` with your actual GitHub username and repository name.

---

## 2️⃣ Setup the Backend (Server)

### Go to the server folder:
```bash
cd server
```

### Install dependencies:
```bash
npm install
```

### Create a `.env` file:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/TaskDB
JWT_SECRET=987654321
JWT_EXPIRES_IN=1h
CLIENT_ORIGIN=http://localhost:3001
```

> 🧠 If you’re using MongoDB Atlas, replace the `MONGO_URI` with your Atlas connection string.

### Start the backend:
```bash
npm run dev
```

✅ You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:3000
```

---

## 3️⃣ Setup the Frontend (Client)

### Open another terminal and go to the client folder:
```bash
cd ../client
```

### Install dependencies:
```bash
npm install
```

### Start the frontend:
```bash
npm start
```

✅ React app will start on [http://localhost:3001](http://localhost:3001)

---

## 4️⃣ Test the App

1. Visit: [http://localhost:3001/signup](http://localhost:3001/signup) → Create a new user  
2. Login at [http://localhost:3001/](http://localhost:3001) → Redirect to `/home`  
3. Visit `/home` → Protected route loads successfully  

---

## 5️⃣ Use MongoDB Atlas (Optional)

If you don’t have local MongoDB, use **MongoDB Atlas**:

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster
3. Add your IP in **Network Access**
4. Copy your connection URI
5. Replace `MONGO_URI` in `.env` with:
```env
MONGO_URI=mongodb+srv://yourusername:yourpassword@cluster.mongodb.net/TaskDB
```

---

## 6️⃣ Folder Overview

```
mern-auth/
├── server/
│   ├── server.js
│   ├── .env
│   ├── config/db.js
│   ├── models/User.js
│   ├── routes/auth.js
│   ├── middleware/auth.js
│   └── package.json
│
└── client/
    ├── src/
    │   ├── App.js
    │   ├── api.js
    │   ├── App.css
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   └── Home.js
    │   └── components/ProtectedRoute.js
    └── package.json
```

---

## 7️⃣ Commands Summary

| Action | Command | Folder |
|--------|----------|---------|
| Install backend deps | `npm install` | `/server` |
| Install frontend deps | `npm install` | `/client` |
| Run backend | `npm run dev` | `/server` |
| Run frontend | `npm start` | `/client` |
| Build frontend for production | `npm run build` | `/client` |

---

## 8️⃣ Common Setup Errors

| Problem | Fix |
|----------|-----|
| **MongoDB not running** | Run `sudo systemctl start mongod` or use Atlas |
| **CORS blocked** | Check `CLIENT_ORIGIN` in `.env` |
| **react-scripts not found** | Run `npm install react-scripts@5.0.1` in `/client` |
| **Port already in use** | Change `PORT` in `.env` or accept 3001 |
| **Unauthorized (401)** | Check if JWT is expired or missing |

---

## 9️⃣ Deployment (Optional)

| Service | Use | Description |
|----------|-----|-------------|
| **Render / Railway** | Backend | Host your Express server |
| **Netlify / Vercel** | Frontend | Deploy your React app |
| **MongoDB Atlas** | Database | Free hosted MongoDB instance |

> When deployed, update your `.env` → `CLIENT_ORIGIN=https://your-frontend-domain.com`

---

## ✅ Done!

Your cloned project should now work locally 🎉  
You can sign up, log in, and test JWT-protected routes right away.

---

### 🧑‍💻 Author
**Prathvi V Shetty** 
**NMAMIT ISE MERN Task Project**  
Educational MERN stack authentication project using JWT & MongoDB.
