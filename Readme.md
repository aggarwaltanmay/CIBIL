<div align="center">
  <h1>🤖 AI-Powered Alternative Credit Scoring Engine</h1>
  <p><em>Enterprise-ready B2B FinTech solution for analyzing credit risk of "thin-file" applicants using alternative data and Generative AI.</em></p>

  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="Express" />
    <img src="https://img.shields.io/badge/Google_GenAI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="GenAI" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  </p>
</div>

<hr />

<details>
  <summary><b>📖 Table of Contents</b> <em>(Click to expand)</em></summary>
  
  - [About The Project](#-about-the-project)
  - [Key Features](#-key-features)
  - [Tech Stack](#-tech-stack)
  - [Architecture Workflow](#-architecture-workflow)
  - [Getting Started](#-getting-started)
  - [Core API Endpoints](#-core-api-endpoints)

</details>

## 🚀 About The Project

Traditional credit scoring models often fail to evaluate individuals with limited credit history ("thin-file" users). This enterprise-grade **AI-Powered Alternative Credit Scoring Engine** ingests alternative JSON data (such as bank transactions and utility payments) to calculate accurate risk scores. 

With built-in **Generative AI integration**, the engine autonomously analyzes transactional behaviors and generates human-readable "Risk Summary Profiles" for loan officers, significantly streamlining the underwriting process.

---

## ✨ Key Features

<details>
<summary><b>1️⃣ Core Alternative Scoring Algorithm</b></summary>
<blockquote>
Calculates risk scores dynamically based on non-traditional financial data points, enabling credit accessibility for underbanked populations.
</blockquote>
</details>

<details>
<summary><b>2️⃣ Generative AI Risk Profiles</b></summary>
<blockquote>
Uses Google Generative AI to interpret complex applicant cash flows and output insightful summary reports for loan officers.
</blockquote>
</details>

<details>
<summary><b>3️⃣ Automated CSV Bank Statement Parsing</b></summary>
<blockquote>
Supports raw CSV uploads for immediate parsing and real-time calculation, functioning as a simulated bank data integration.
</blockquote>
</details>

<details>
<summary><b>4️⃣ Real-time Algorithmic Tuning</b></summary>
<blockquote>
Features dynamic configuration for algorithm threshold adjustments without requiring backend restarts or code deployments.
</blockquote>
</details>

<details>
<summary><b>5️⃣ Comprehensive Admin Dashboard & PDF Exports</b></summary>
<blockquote>
A React-based UI built with Recharts allows for interactive data visualization of applicant metrics. Incorporates automated PDF report generation directly from the UI.
</blockquote>
</details>

---

## 🛠 Tech Stack

| Domain | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, React Router, Recharts, Lucide React, HTML2PDF |
| **Backend** | Node.js, Express, JavaScript (ES6+), Multer (File Uploads) |
| **AI** | Google Generative AI SDK (`@google/genai`) |
| **Data Processing**| `csv-parse` |

---

## 🏗 Architecture Workflow

```mermaid
graph TD
    A[Frontend Dashboard] -->|User uploads CSV statement| B(Backend API)
    B --> C{CSV Parser Engine}
    C -->|Extracts Txn Data| D[Alternative Scoring Algorithm]
    D --> E[Calculated Risk Score & Level]
    E --> F[Google GenAI Service]
    F -->|Analyzes behavioral patterns| G[Human-readable Risk Profile]
    G --> A
    E --> A
```

---

## 💻 Getting Started

Follow these steps to set up the project locally.

### 1. Prerequisites
- **Node.js**: v18 or newer
- **npm** or **yarn**
- **Google Gemini API Key**

### 2. Backend Setup
```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file and add your Google GenAI API Key
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start the server (runs on port 5001)
npm start
```

### 3. Frontend Setup
Open a new terminal window:
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
Navigate to `http://localhost:5173` to access the applicant dashboard.

---

## 📡 Core API Endpoints

| Method | Endpoint | Description |
|:---:|---|---|
| `GET` | `/api/applicants` | Retrieve summary data for all applicants |
| `GET` | `/api/applicants/:id` | Fetch detailed data and calculated alt score for a specific applicant |
| `POST` | `/api/applicants` | Create a new applicant instance |
| `POST` | `/api/applicants/upload-statement` | Upload a CSV bank statement to generate scores dynamically |
| `POST` | `/api/applicants/:id/analyze` | Trigger Google Generative AI to generate a detailed Risk Summary Profile |
| `GET` | `/api/config` | Retrieve current algorithm configuration |
| `PUT` | `/api/config` | Update scoring engine parameters in real-time |

---

<div align="center">
  <i>Developed to revolutionize B2B FinTech underwriting.</i>
</div>
