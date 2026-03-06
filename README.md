# MedInsight

MedInsight is an AI-powered full-stack web application designed to help doctors and patients quickly extract and understand critical information from medical reports (PDFs).

## Features
- **PDF Text Extraction**: Securely extracts text from uploaded medical PDFs.
- **AI Analysis**: Identifies Diseases, Medications, Allergies, and Abnormal test results, and structures them into JSON format.
- **Modern Healthcare UI**: A clean, responsive, Tailwind CSS-powered dashboard mimicking professional healthcare software aesthetics.

---

## Getting Started

This project is divided into an `Express.js` backend and a `React (Vite)` frontend. You need to run both concurrently.

### 1. Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup Environment Variables:
   Open `backend/.env` and add your OpenAI API key.
   ```env
   PORT=5000
   OPENAI_API_KEY=your_actual_openai_api_key_here
   ```
   *(Note: If you do not provide a key or leave it empty, the backend will gracefully fallback to returning mock AI insights, so you can still test the UI!)*
4. Start the server:
   ```bash
   node server.js
   # Server running on port 5000
   ```

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the local URL provided by Vite (usually `http://localhost:5173`).

---

## Project Architecture

- **Frontend**: React hooks, `react-router-dom` for navigation, `axios` for API calls, `lucide-react` for beautiful iconography, and `tailwindcss` for styling.
- **Backend**: Express parsing `multipart/form-data` using `multer` from memory. PDF texts are extracted via `pdf-parse` buffer array, which is securely fed to the OpenAI API using structured JSON output prompts.

Enjoy building with MedInsight!
