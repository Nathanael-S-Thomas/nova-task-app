# 🚀 Nova Task Manager

<p align="center">
  <b>A modern, full-stack task management web application</b>
  <br/>
  Organize tasks, manage your workflow, and stay productive.
</p>

<p align="center">
  <a href="https://nova-task-manager-cu7w.onrender.com">
    <img src="https://img.shields.io/badge/LIVE%20DEMO-Visit%20App-2ea44f?style=for-the-badge&logo=render&logoColor=white" alt="Live Demo"/>
  </a>
  <a href="https://github.com/Nathanael-S-Thomas/nova-task-app">
    <img src="https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github" alt="GitHub"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-Framework-black?style=flat&logo=express"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/HTML5-Frontend-E34F26?style=flat&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/Deployment-Render-46E3B7?style=flat&logo=render&logoColor=black"/>
</p>

---

## 🌐 Live Application

<p align="center">
  <a href="https://nova-task-manager-cu7w.onrender.com">
    <img src="https://img.shields.io/badge/Open_Nova_Task_Manager-Click_Here-blue?style=for-the-badge" alt="Open Application"/>
  </a>
</p>

**Live URL:** https://nova-task-manager-cu7w.onrender.com

Nova Task Manager is a web-based task management application designed to help users organize, track, and manage their daily tasks through a simple and accessible interface.

---

## 📖 About the Project

Nova Task Manager is a full-stack web development project built using Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript.

The application demonstrates the integration of frontend technologies, backend server architecture, database connectivity, and cloud deployment to create a functional web application.

The project is hosted online, allowing users to access the application through a web browser without installing it locally.

---

## ✨ Features

- 📋 **Task Management** – Create and manage tasks.
- 📝 **Task Organization** – Organize tasks according to your workflow.
- 💾 **Database Persistence** – Store application data using MongoDB.
- 🌐 **Web-Based Application** – Access the application through a browser.
- ⚡ **RESTful Backend** – Backend powered by Node.js and Express.
- 📱 **Responsive Interface** – Designed for convenient web interaction.
- ☁️ **Cloud Deployment** – Hosted on Render.
- 🔗 **GitHub Integration** – Source code managed through Git and GitHub.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[Web Browser]
    B --> C[HTML CSS JavaScript Frontend]
    C --> D[Node.js Server]
    D --> E[Express.js Backend]
    E --> F[MongoDB Atlas]
    F --> E
    E --> C
    C --> B
```

### Application Workflow

1. The user accesses Nova Task Manager through a web browser.
2. The frontend displays the application's interface.
3. JavaScript handles frontend interactions.
4. Requests are processed by the Node.js and Express.js backend.
5. The backend communicates with MongoDB.
6. MongoDB stores and retrieves application data.
7. The backend returns responses to the frontend.
8. The interface updates according to the response.

---

## 🔄 Application Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Open Nova Task Manager]
    B --> C[Load Web Interface]
    C --> D{User Interaction}
    D -->|Create or Manage Task| E[Send Request]
    E --> F[Express Server]
    F --> G[MongoDB Database]
    G --> H[Process Database Operation]
    H --> I[Return Response]
    I --> J[Update User Interface]
    J --> D
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the web application |
| CSS3 | Styling and layout |
| JavaScript | Frontend interactivity |
| Node.js | Backend runtime environment |
| Express.js | Backend web framework |
| MongoDB Atlas | Cloud database |
| Git | Version control |
| GitHub | Source code repository |
| Render | Application hosting |

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,nodejs,express,mongodb,git,github" alt="Technology Stack"/>
</p>

---

## 📂 Project Structure

```text
nova-task-app/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

### Directory Overview

| File / Directory | Description |
|---|---|
| `public/` | Frontend files |
| `index.html` | Application interface |
| `style.css` | Styling and layout |
| `script.js` | Frontend logic |
| `server.js` | Express backend server |
| `package.json` | Project dependencies and scripts |
| `.env.example` | Example environment configuration |
| `.gitignore` | Files excluded from version control |
| `README.md` | Project documentation |

---

## 🖼️ Screenshots

> Screenshots of the application can be added to the `docs/screenshots/` directory.

### Application Interface

![Nova Task Manager Application](docs/screenshots/dashboard.png)

### Task Management

![Task Management Interface](docs/screenshots/tasks.png)

### Mobile Interface

![Mobile Interface](docs/screenshots/mobile.png)

---

## ⚙️ Installation and Setup

Follow these steps to run Nova Task Manager locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Nathanael-S-Thomas/nova-task-app.git
```

### 2. Navigate to the Project

```bash
cd nova-task-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
```

Replace the placeholders with your actual configuration values.

### 5. Start the Application

```bash
npm start
```

### 6. Open the Application

Navigate to:

```text
http://localhost:3000
```

---

## ☁️ Deployment

Nova Task Manager is deployed using Render.

### Deployment Architecture

| Component | Platform |
|---|---|
| Application Hosting | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |
| Backend | Node.js + Express.js |

### Deployment Process

1. Push the project to GitHub.
2. Connect the repository to Render.
3. Configure the build command.
4. Configure the start command.
5. Add environment variables.
6. Deploy the application.
7. Access the application through the public URL.

### Live Deployment

**https://nova-task-manager-cu7w.onrender.com**

---

## 🔐 Environment Variables

The application uses environment variables for configuration.

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `SESSION_SECRET` | Secret used by the application, if configured |
| `PORT` | Server port, managed by the deployment environment where applicable |

> Never commit your actual `.env` file or database credentials to GitHub.

---

## 🎯 Project Objectives

- Understand full-stack web development.
- Build a backend using Node.js and Express.
- Connect a web application to MongoDB.
- Implement frontend-backend communication.
- Understand database-driven applications.
- Use Git and GitHub for version control.
- Deploy a web application to a cloud platform.

---

## 📚 Learning Outcomes

Through this project, the following concepts were explored:

- Frontend and backend integration.
- Node.js application development.
- Express server configuration.
- MongoDB database connectivity.
- Environment variable management.
- Git version control.
- GitHub repository management.
- Cloud application deployment.
- Hosting a web application using Render.

---

## 🔮 Future Improvements

- User authentication and account management.
- Task priority levels.
- Task deadlines and reminders.
- Search and filtering functionality.
- Task categories.
- Dashboard analytics.
- Improved mobile responsiveness.
- Drag-and-drop task organization.

---

## 👨‍💻 Developer

**Nathanael S. Thomas**

B.Tech – Computer Science & Engineering

Project: Nova Task Manager

<p align="center">
  <a href="https://github.com/Nathanael-S-Thomas">
    <img src="https://img.shields.io/badge/GitHub-Nathanael--S--Thomas-black?style=for-the-badge&logo=github" alt="GitHub Profile"/>
  </a>
</p>

---

## 🔗 Project Links

| Resource | Link |
|---|---|
| 🌐 Live Application | [Nova Task Manager](https://nova-task-manager-cu7w.onrender.com) |
| 💻 GitHub Repository | [nova-task-app](https://github.com/Nathanael-S-Thomas/nova-task-app) |

---

<p align="center">
  <b>Built with ❤️ using Node.js, Express.js, MongoDB and JavaScript.</b>
</p>
