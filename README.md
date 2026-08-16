# Smart Resume Builder + ATS Score Checker

A full-stack MERN application that lets users build a structured resume, preview it in a polished layout, download it as a PDF, and check how well it matches a job description using a custom-built ATS (Applicant Tracking System) scoring engine.

## Features

- **User Authentication** — Secure signup/login with JWT-based session management and bcrypt password hashing.
- **Resume Builder** — Multi-section form to capture personal info, education, experience, projects, skills, and certifications.
- **Resume Preview** — Clean, ATS-friendly, single-column resume layout generated from saved data.
- **PDF Export** — One-click download of the resume as a PDF using `html2pdf.js`.
- **ATS Score Checker** — Paste any job description and get a match score (%) between your resume and the JD, calculated using TF-IDF vectorization and cosine similarity — implemented from scratch, without external NLP scoring libraries.

## Tech Stack

**Frontend:** React (Vite), React Router, Axios
**Backend:** Node.js, Express.js
**Database:** MongoDB (Mongoose ODM)
**Auth:** JSON Web Tokens (JWT), bcrypt.js
**NLP / ATS Engine:** `natural` (TF-IDF) + custom cosine similarity implementation
**PDF Generation:** html2pdf.js

## How the ATS Score Works

1. The resume's skills, experience descriptions, and project descriptions are combined into a single text block.
2. Both the resume text and the pasted job description are converted into TF-IDF vectors using the `natural` package.
3. Cosine similarity between the two vectors is calculated manually (dot product ÷ product of magnitudes).
4. The similarity score is converted into a percentage match — this is the ATS score shown to the user.

This mirrors how many real-world ATS keyword-matching systems score resumes against job descriptions.

## Project Structure

```
resume-ats/
├── client/                 # React frontend
│   └── src/
│       ├── pages/           # Signup, Login, Dashboard, ResumeBuilder, ResumePreview, ATSChecker
│       └── api/axios.js     # Axios instance with auth token interceptor
└── server/                 # Express backend
    ├── controllers/         # authController, resumeController, atsController
    ├── models/               # User.js, Resume.js
    ├── routes/               # authRoutes, resumeRoutes, atsRoutes
    ├── middleware/            # authMiddleware (JWT verification)
    └── utils/                  # atsScorer.js (TF-IDF + cosine similarity logic)
```

## API Endpoints

| Method | Endpoint               | Description                             | Protected |
|--------|-------------------------|------------------------------------------|-----------|
| POST   | `/api/auth/signup`      | Register a new user                       | No        |
| POST   | `/api/auth/login`       | Login and receive a JWT                     | No        |
| POST   | `/api/resume/create`    | Create a resume for the logged-in user        | Yes       |
| GET    | `/api/resume/my-resume` | Fetch the logged-in user's resume               | Yes       |
| PUT    | `/api/resume/update`    | Update the logged-in user's resume                | Yes       |
| DELETE | `/api/resume/delete`    | Delete the logged-in user's resume                  | Yes       |
| POST   | `/api/ats/score`        | Get an ATS match score against a job description      | Yes       |

## Getting Started

### Backend
```bash
cd server
npm install
# Create a .env file with: PORT, MONGO_URI, JWT_SECRET
npx nodemon server.js
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Future Improvements

- Synonym mapping to improve TF-IDF matching accuracy (e.g. "ML" ↔ "Machine Learning")
- In-app resume editing (pre-filled update flow instead of create-only)
- Multiple resume templates
- RAG-based resume/JD matcher for deeper, LLM-generated suggestions

## Author

Palak Chadha — Computer Engineering, Thapar Institute of Engineering and Technology