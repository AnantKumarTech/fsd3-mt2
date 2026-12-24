# Campus Facility Complaint Management System

Full Stack Development MT2 practical project built with React (Vite), Node.js, Express, MongoDB and Mongoose.
## Live Deployment (Vercel + Render)

- **Frontend App:** [https://fsd3-mt2-ggmd.vercel.app](https://fsd3-mt2-ggmd.vercel.app)
- **Backend API:** [https://fsd3-mt2-backend-06j7.onrender.com](https://fsd3-mt2-backend-06j7.onrender.com)
## Features
- Submit campus facility complaints; new records default to `Pending`.
- List, search by roll number, filter by category/status, view details, update status and delete complaints.
- Dashboard counts for total, pending, in-progress and resolved complaints.
- Mongoose validation and automatic `createdAt` / `updatedAt` timestamps.

## Prerequisites
- Node.js 18 or newer and npm
- MongoDB Atlas account or local MongoDB instance

## 1. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI` to your MongoDB connection string. The database name is `CampusComplaintDB` and MongoDB creates the `complaints` collection when the first complaint is inserted.

Example `.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER/CampusComplaintDB?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. You can verify it at `http://localhost:5000/api/health`.

## 2. Configure the frontend
Open a second terminal from the project root:
```bash
cd frontend
npm install
```
Copy `frontend/.env.example` to `frontend/.env` (optional for local development; the default is `http://localhost:5000/api`). Then run:
```bash
npm run dev
```
Open the URL printed by Vite, usually `http://localhost:5173`.

Keep `CLIENT_URL` in `backend/.env` aligned with the frontend origin. For multiple local or deployed origins, use a comma-separated list.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/complaints` | Create a complaint |
| GET | `/api/complaints` | List complaints; optional `rollNumber`, `category`, `status` query filters |
| GET | `/api/complaints/:id` | Get complaint details |
| PUT | `/api/complaints/:id` | Update complaint fields/status |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/dashboard` | Return total/pending/inProgress/resolved counts |

## Render deployment
1. Push this repository to GitHub.
2. On Render, create a **Web Service** from the repository. Set root directory to `backend`, build command `npm install`, start command `npm start`. Add `MONGODB_URI` and `CLIENT_URL` environment variables. `CLIENT_URL` should be the deployed frontend URL.
3. Create a **Static Site** from the same repository. Set root directory to `frontend`, build command `npm install && npm run build`, publish directory `dist`. Add `VITE_API_URL=https://YOUR-BACKEND.onrender.com/api`.
4. Redeploy the frontend after setting `VITE_API_URL`. Update the backend `CLIENT_URL` to the exact frontend URL and redeploy the backend.
5. Test creating, listing, viewing, updating and deleting a complaint on the deployed site.

## GitHub submission
Run these commands from the `fsd3-mt2` project root:
```bash
git init
git add .
git commit -m "Build campus facility complaint management system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fsd3-mt2.git
git push -u origin main
```
Do not commit `.env`, database credentials, or `node_modules`. Replace the footer placeholders in `frontend/src/App.jsx` with your actual name and roll number before submission.

## Important note about the examination PDF
The functional requirements describe a **Campus Facility Complaint Management System** and specify complaint APIs. The evaluation table separately mentions “Event REST APIs” and “Student Registration REST APIs”, and the final submission paragraph says “Campus Event Registration System”. These labels conflict with the main problem statement. This implementation follows the detailed complaint-management requirements. Ask your instructor whether those two evaluation rows are a typo or whether additional event/student-registration APIs are expected.
