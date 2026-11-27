# Nova — Task Management Dashboard

A full-stack task manager with a responsive dark UI, authentication, and CRUD tasks using HTML, CSS, JavaScript, Express, MongoDB and Mongoose.

## Features
- Register/login/logout with hashed passwords (bcrypt)
- Session authentication stored in MongoDB
- Personal task list with create/edit/delete/complete
- Priority and due date fields, search, filters and sorting
- Responsive dashboard and progress summary

## Requirements
- Node.js (18+ recommended)
- MongoDB running locally OR MongoDB Atlas connection string

## Run
1. Open this folder in VS Code or terminal.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure `MONGODB_URI` and `SESSION_SECRET`.
4. Start MongoDB (if using local MongoDB).
5. Run: `npm start`
6. Visit: http://localhost:3000

## MongoDB Atlas
Create a cluster, add your IP to Network Access, create a database user, and set the connection URI in `.env`:
`MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER/nova_tasks?retryWrites=true&w=majority`

Do not commit `.env` to GitHub. This starter is for educational/demo use; before production deployment, add rate limiting, CSRF protection, stronger session-secret management, HTTPS, and secure cookie configuration behind your deployment proxy.
