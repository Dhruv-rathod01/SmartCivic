
<div align="center">

# 🏙️ SmartCivic

### AI-Powered Civic Issue Reporting & Tracking Platform

**Smarter Cities. Better Communities. Empowered Citizens.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-FFB800?style=for-the-badge&logoColor=black)](https://smart-civic-eight.vercel.app)

![GitHub Stars](https://img.shields.io/github/stars/Dhruv-rathod01/SmartCivic?style=social)
![GitHub Forks](https://img.shields.io/github/forks/Dhruv-rathod01/SmartCivic?style=social)
![Last Commit](https://img.shields.io/github/last-commit/Dhruv-rathod01/SmartCivic)

</div>

---

## 📖 About the Project

SmartCivic is a full-stack MERN web application designed to simplify civic issue reporting and complaint tracking.

The platform enables citizens to report local problems such as garbage, damaged roads, water leakage, broken streetlights, and drainage issues through a centralized digital platform.

With AI-powered assistance, secure authentication, cloud-based image storage, and complaint status tracking, SmartCivic aims to improve citizen engagement and support smarter urban communities.

---

## 🌐 Live Demo

🔗 **Visit SmartCivic:** https://smart-civic-eight.vercel.app

---

## 📸 Application Screenshots

### 🔐 Authentication & Login

Secure user authentication with traditional login and Google OAuth 2.0 integration.

<div align="center">
  <img src="./screenshots/SmartCivic.png.webp" alt="SmartCivic Login Page" width="100%" />
</div>

### 🏠 Community Dashboard

Explore reported civic issues, search complaints, and interact with community reports.

<div align="center">
  <img src="./screenshots/SmartCivic1.webp" alt="SmartCivic Dashboard" width="100%" />
</div>

### 📝 Civic Issue Reporting

Report local civic problems across 14 different categories through an intuitive interface.

<div align="center">
  <img src="./screenshots/SmartCivic2.webp" alt="SmartCivic Report Issue Page" width="100%" />
</div>

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🔐 Secure Authentication | JWT-based authentication and Bcrypt password hashing |
| 🔑 Google OAuth | Sign in securely using Google accounts |
| 📝 Issue Reporting | Report civic problems with descriptions and locations |
| 📸 Image Upload | Upload images as evidence of civic issues |
| ☁️ Cloud Storage | Cloudinary integration for persistent image storage |
| 📊 Complaint Tracking | Track Pending, In Progress, and Resolved complaints |
| 🤖 AI Assistant | Gemini-powered conversational assistance |
| 🔍 Search | Search reports by issue, location, or username |
| 👍 Community Engagement | Like and interact with civic reports |
| 👤 Profile Management | Manage personal information and passwords |
| 🛡️ Rate Limiting | Protect APIs against excessive requests |
| 📱 Responsive Design | Optimized for mobile, tablet, and desktop |

---

## 🛠️ Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

### Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)

### Authentication & Security

![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Google OAuth](https://img.shields.io/badge/Google_OAuth-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Bcrypt](https://img.shields.io/badge/Bcrypt-333333?style=for-the-badge)
![Passport.js](https://img.shields.io/badge/Passport.js-34E27A?style=for-the-badge&logo=passport&logoColor=black)

### AI & Cloud Services

![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![Multer](https://img.shields.io/badge/Multer-FF6600?style=for-the-badge)

### Deployment & Development Tools

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Citizen / User] --> B[React Frontend - Vercel]
    B --> C[Express REST API - Render]
    C --> D[Authentication Middleware]
    D --> E[Controllers]
    E --> F[(MongoDB Atlas)]
    E --> G[Cloudinary Storage]
    E --> H[Google Gemini AI]
    C --> I[Google OAuth 2.0]
```

SmartCivic follows a modular client-server architecture with separate frontend and backend applications.

- React manages the user interface.
- Express handles REST API requests.
- Middleware manages authentication and rate limiting.
- MongoDB stores user information and civic reports.
- Cloudinary handles image storage.
- Google Gemini powers the AI assistant.

---

## 🤖 SmartCivic AI Assistant

SmartCivic integrates Google Gemini to provide conversational assistance to citizens.

### AI Capabilities

- Answer civic issue-related questions.
- Provide information about user complaints.
- Summarize complaint statistics.
- Explain complaint status.
- Guide users through the reporting process.
- Provide contextual assistance using user report data.

The assistant uses authenticated user report information to generate relevant responses.

---

## 📌 Supported Civic Issue Categories

| Category | Category |
|----------|----------|
| 🚨 Emergency Report | 🗑️ Garbage |
| 💧 Water Supply & Quality | 🌊 Drainage Issues |
| 🛣️ Roads & Footpaths | 💡 Streetlights |
| 🦟 Mosquito Control | 🌳 Parks & Trees |
| ⚡ Electricity Issues | 🔊 Noise Pollution |
| 🏗️ Illegal Constructions | 🐕 Stray Animals |
| 🚻 Sanitation | 📋 Other Issues |

---

## 🔄 Application Workflow

```mermaid
flowchart LR
    A[Register / Login] --> B[Select Category]
    B --> C[Enter Issue Details]
    C --> D[Upload Image]
    D --> E[Submit Complaint]
    E --> F[Track Status]
```

### Complaint Status

- 🟡 **Pending:** Complaint has been submitted.
- 🔵 **In Progress:** Complaint is being processed.
- 🟢 **Resolved:** Complaint is marked as resolved.

---

## 🔒 Security Features

- JWT-based user authentication.
- Bcrypt password hashing.
- HTTP-only authentication cookies.
- Google OAuth 2.0 authentication.
- Protected frontend and backend routes.
- API rate limiting.
- CORS configuration.
- File upload validation.
- Environment-based credential management.

---

## 📂 Project Structure

```text
SmartCivic/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── package.json
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   └── Pages/
│   └── package.json
│
├── screenshots/
│   ├── SmartCivic.png.webp
│   ├── SmartCivic1.webp
│   └── SmartCivic2.webp
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

You will also need accounts or credentials for MongoDB Atlas, Cloudinary, Google OAuth, and Google Gemini.

### 1. Clone the Repository

```bash
git clone https://github.com/Dhruv-rathod01/SmartCivic.git
cd SmartCivic
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables for:

- MongoDB connection URI
- JWT secret
- Google OAuth client ID and secret
- Cloudinary cloud name, API key and API secret
- Gemini API key
- Frontend and backend URLs

Start the backend server:

```bash
node app.js
```

### 3. Frontend Setup

Open a new terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

> Never commit your `.env` files or API credentials to GitHub.

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate user |
| GET | `/logout` | Logout user |
| GET | `/auth/google` | Google OAuth login |
| GET | `/auth/google/callback` | Google OAuth callback |

### Civic Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/home` | Fetch community reports |
| POST | `/post` | Submit a new civic report |
| GET | `/my-reports` | Fetch authenticated user's reports |
| GET | `/like/:id` | Toggle report like |

### AI Assistant

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/chatbot` | Process user queries using AI |

---

## ☁️ Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |
| AI Integration | Google Gemini |

---

## 🎯 Project Objectives

- Simplify the civic complaint reporting process.
- Encourage citizen participation in community development.
- Provide a centralized platform for civic issues.
- Improve transparency through complaint status tracking.
- Use artificial intelligence to enhance citizen assistance.
- Support the development of smarter and cleaner cities.

---

## 🔮 Future Enhancements

- [ ] AI-based civic issue detection using YOLO.
- [ ] Automatic issue classification from uploaded images.
- [ ] GPS-based automatic location detection.
- [ ] Dedicated administrative dashboard.
- [ ] Role-based access for municipal authorities.
- [ ] Automated complaint assignment.
- [ ] Real-time notifications.
- [ ] Interactive maps for reported issues.
- [ ] Civic issue analytics and visualization.
- [ ] Multilingual AI assistance.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a pull request.

---

## 👨‍💻 Developer

<div align="center">

### Dhruv Rathore

**Full Stack MERN Developer | Java Programmer**

🎓 B.Tech Computer Science & Engineering  
🏫 Galgotias University (2023–2027)  
💻 800+ DSA Problems Solved  
🏆 SIH Pre-Qualifier 2025  

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Dhruv-rathod01)
[![Portfolio](https://img.shields.io/badge/Portfolio-FFB800?style=for-the-badge&logo=github&logoColor=black)](https://github.com/Dhruv-rathod01/Dhruv-Portfolio)

</div>

---

## ⭐ Support the Project

If you find SmartCivic useful or interesting, consider giving this repository a star.

<div align="center">

**Built with ❤️ and a vision for smarter cities.**

**SmartCivic © 2026**

</div>
