# AI Interview Preparation Platform
### CS Placements Ready ATS Scanner, Simulator & Analytics Portal

An enterprise-grade, MVC-architected Full Stack application designed for Computer Science placement preparation. Candidates upload resumes to check ATS metrics, practice in timed AI mock simulation sessions customized to their resume stack, receive report cards, and Placement Officers monitor metrics via an administrative analytics dashboard.

---

## Technical Stack & Architecture

- **Backend**: Java 17, Spring Boot 3.x, Spring Security (Stateless JWT Authentication), Spring Data JPA.
- **Frontend**: React 18, Vite, Tailwind CSS, Lucide icons.
- **Database**: PostgreSQL 15, Spring Boot schema migrations.
- **Parsers**: Apache PDFBox 3.x (PDF text extraction), Apache POI 5.x (Microsoft Word DOCX extraction).
- **AI Integrations**: Google Gemini 1.5 Flash API (strict JSON schema outputs).
- **Containerization**: Docker, Docker Compose, Nginx reverse proxy.
- **CI/CD**: GitHub Actions workflows.

---

## Seed Credentials & Roles

| Account Type | Email | Password | Role / Authority | Description |
|---|---|---|---|---|
| **Candidate** | `candidate@placement.com` | `secretpassword` | `ROLE_USER` | Enters dashboard, scans resume, practices simulator mocks, reviews report cards. |
| **Placement Admin** | `admin@placement.com` | `adminpassword` | `ROLE_ADMIN` | Views candidates table, reads resume ATS grades, reads mock counts, and tracks placement readiness. |

---

## REST API Endpoints

### Authentication & Profiles (`/api/auth`, `/api/users`)
- `POST /api/auth/register` - Registers candidate.
- `POST /api/auth/login` - Authenticates and returns JWT token.
- `POST /api/auth/forgot-password` - Requests reset token.
- `POST /api/auth/reset-password` - Resets password using valid token.
- `PUT /api/users/profile` - Modifies user name.

### Resume Scanning & ATS Analysis (`/api/resumes`)
- `POST /api/resumes/upload` - Uploads document file and runs ATS scoring check.
- `GET /api/resumes/latest` - Fetches latest scanned score details.

### Mock Interview Simulator (`/api/interviews`)
- `GET /api/interviews/stats` - Fetches candidate overall aggregates.
- `GET /api/interviews` - Lists past mock sessions history.
- `POST /api/interviews/generate` - Generates mock questions using Gemini context.
- `POST /api/interviews/{id}/submit` - Submits ungraded answers and stops session timer.
- `POST /api/interviews/{id}/evaluate` - Triggers Gemini grading loop and updates scores.
- `GET /api/interviews/{id}/report` - Fetches detailed question-answer report card comparisons.

### Admin Portal (`/api/admin`)
- `GET /api/admin/candidates` - Retrieves candidate summaries and Placement Readiness grades (Readonly to Admin role).

---

## Local Development Startup

### 1. Prerequisite Database Setup
Ensure PostgreSQL is running locally or spin it up using Docker:
```bash
docker-compose up -d
```

### 2. Configure Backend API Keys
Configure your Google Generative AI API key inside `backend/src/main/resources/application.properties`:
```properties
gemini.api.key=YOUR_ACTUAL_GEMINI_API_KEY
```
*(If the key is not set or equals `MOCK_KEY`, the application will use the local developer grading and questionnaire seeds.)*

### 3. Launch Spring Boot
```bash
cd backend
./mvnw spring-boot:run
```

### 4. Launch React Client
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Production Docker Deployment

Deploy the entire database, Spring Boot server, and Nginx reverse proxy using one single command at the root folder:
```bash
docker-compose -f docker-compose.prod.yml up --build -d
```
The application will launch on **port 80** under [http://localhost](http://localhost). Nginx serves client assets and routes `/api` REST traffic internally to the Spring Boot instance.
