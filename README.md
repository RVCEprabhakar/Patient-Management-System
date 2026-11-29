# Patient Management System

A web-based Patient Management System developed using React.js, Node.js, Express.js, and MongoDB. This application allows an administrator to manage patient records through a simple dashboard.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- Mongoose
- REST APIs

### Database
- MongoDB Atlas

### Containerization
- Docker
- Docker Compose

## Features

### Admin Module
- Admin Login
- Admin Dashboard
- View all patient records
- Search patients by ID, name, phone number, or email

### Patient Management
- Add new patient records
- View individual patient details
- Update patient information
- Delete patient records

### Database
- MongoDB Atlas integration
- Store and retrieve patient records
- Separate Admin and Patient collections

### Docker
- Backend Dockerfile
- Frontend Dockerfile
- Docker Compose configuration to run frontend and backend containers together

## Patient Information

The application manages the following patient details:

- Patient Name
- Email
- Phone Number
- Age
- Gender
- Address

## Project Structure

```text
Patient-Management-System/
│
├── backend/
│   ├── models/
│   │   ├── Admin.js
│   │   └── Patient.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   └── patientRoutes.js
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── PatientForm.jsx
│   │   │   └── PatientDetails.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/login` | Admin login |
| POST | `/api/patients` | Add a patient |
| GET | `/api/patients` | Get all patients |
| GET | `/api/patients/:id` | Get patient by ID |
| PUT | `/api/patients/:id` | Update patient |
| DELETE | `/api/patients/:id` | Delete patient |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Patient-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

```env
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the backend:

```bash
npm start
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Docker Setup

Build and run the frontend and backend containers:

```bash
docker compose up --build -d
```

Check running containers:

```bash
docker ps
```

Stop containers:

```bash
docker compose down
```

## Future Improvements

- Password encryption using bcrypt
- JWT-based authentication and authorization
- Patient registration and login
- Improved form validation
- Responsive user interface
- Cloud deployment

## Author

Developed as a full-stack web development practice project.
