# CareerTrack – Job Application Tracker

CareerTrack is a MERN stack web application that helps users manage and track their job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Track application status.
- View dashboard statistics.
- Search applications by company, job role, and location.
- Store application details in MongoDB.
- Responsive blue-and-white dashboard design.

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Application Details

Each job application contains:

1. Company Name
2. Job Role
3. Location
4. Job Type
5. Applied Date
6. Application Deadline
7. Status
8. Notes

## Project Structure

```text
CareerTrack/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sushma2320/CareerTrack.git
cd CareerTrack
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder.

Add:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Replace the placeholder with your own MongoDB connection string.

### 4. Start the backend

```bash
cd backend
node server.js
```

Backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/applications | Create application |
| GET | /api/applications | Get all applications |
| GET | /api/applications/:id | Get one application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |
| GET | /api/applications/stats | Get statistics |

## Application Status

- Applied
- Interview
- Selected
- Rejected

## Future Improvements

- User authentication and login.
- Application reminders.
- Advanced filtering and sorting.
- Data visualization and analytics.

## Author

Developed as a Software Developer Intern technical assessment project.

**Project Name:** CareerTrack – Job Application Tracker

**Category:** MERN Stack Web Application
## AI Development Experience – Code0

I used the Code0 VS Code extension during the development and improvement of CareerTrack.

### Code0 Activities

| Activity | What Code0 helped with | My verification |
|---|---|---|
| Project analysis | Reviewed the project structure, architecture, and code quality. | Reviewed the suggestions and identified areas for improvement. |
| CSS cleanup | Removed leftover Vite template styles from the frontend. | Ran the frontend production build successfully. |
| Date field alignment | Fixed the alignment of Applied Date and Application Deadline labels with their respective inputs. | Checked the changes and confirmed that the frontend production build succeeded. |

### My Learning

Code0 helped me understand my project structure, identify UI issues, and improve the code. I reviewed the proposed changes and verified the frontend build independently before considering the tasks complete.
## Application Screenshots

### Dashboard
![CareerTrack Dashboard](screenshots/dashboard.jpg)

### My Applications
![My Applications](screenshots/applications.jpg)

### Add Application
![Add Application](screenshots/add-application.jpg)

### Edit Application
![Edit Application](screenshots/edit-application.jpg)
## Live Demo

Try the deployed CareerTrack application here:

**Live Website:** https://career-track-rouge.vercel.app/