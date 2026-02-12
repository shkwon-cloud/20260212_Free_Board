# OpenBoard - Minimal & Fast Community

## 🚀 Get Started

### 1. Backend Setup (FastAPI)
```bash
cd backend
pip install -r requirements.txt
# Run the server
uvicorn main:app --reload
```
*The API will be available at http://localhost:8000*

### 2. Frontend Setup (React + Vite + Tailwind)
```bash
cd frontend
npm install
npm run dev
```
*The app will be available at http://localhost:5173*

## 🛠 Tech Stack
- **Frontend**: React, React Query, Tailwind CSS v4, Lucide Icons
- **Backend**: FastAPI, SQLAlchemy, Pydantic, Passlib (Bcrypt)
- **Database**: MySQL

## 📝 Key Features
- **No Membership**: Anyone can write and comment.
- **Password Protection**: Secure your posts/comments with a private password.
- **Responsive**: Works perfectly on mobile and desktop.
- **Modern UI**: Clean, premium aesthetics with Tailwind CSS v4.
