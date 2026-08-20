<div align="center">
  <img src="frontend/public/logo.png" alt="Check It Logo" width="200"/>
  <h1>Check It</h1>
  <p><strong>Advanced Biometric & Synthetic Media Detection Portal</strong></p>
</div>

---

## 🛑 Why We Need *Check It*
In an era where synthetic media and deepfakes are becoming increasingly indistinguishable from reality, the potential for digital fraud, identity theft, and misinformation is at an all-time high. **Check It** serves as a vital first line of defense. By utilizing advanced biometric neural engines and metadata analysis, it helps users quickly assess the authenticity of images, audio, and video files before they can be weaponized.

## ⚙️ How It Works
Check It offers a seamless, secure portal for users to scan media:
1. **Upload & Initial Scan:** Users upload a file (Image, Video, or Audio). The system first performs a deep metadata integrity check to evaluate extraction parameters.
2. **Biometric Engine:** The core deep-learning neural network analyzes the file for synthetic noise, blending artifacts, and AI-generation markers.
3. **Risk Scoring & Verdict:** The model aggregates the findings into a final probabilistic risk score (e.g., *10% AI-generated* vs *90% Authentic*). 
4. **PDF Reports & Next Steps:** Users can generate and download comprehensive forensic PDF reports. If media is flagged as highly suspicious, the integrated AI Risk Chatbot provides actionable guidance, including direct links to report incidents to official government cybercrime portals.

## 🏗️ Project Structure
Check It is built on a modern, decoupled architecture running entirely via Docker containers.

### 🌐 Frontend (`/frontend`)
- **Framework:** React + Vite
- **Styling:** Tailwind CSS with a custom, highly responsive dark glassmorphism theme.
- **Key Features:** Animated dropzones, interactive risk gauges, AI chatbot integration, and responsive incident log dashboards.

### 🧠 Backend (`/backend`)
- **Framework:** FastAPI (Python 3.11)
- **Database:** PostgreSQL (with SQLAlchemy and Alembic for migrations)
- **Storage:** MinIO (S3-compatible object storage for media and generated reports)
- **AI Integration:** Google Gemini integration for conversational context and generative PDF forensic reports.
- **Background Tasks:** Asynchronous media processing and verification protocols.

## 🚀 Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/swapnilaryajua-lgtm/check-it.git
   cd check-it
   ```
2. Build and start the services using Docker Compose:
   ```bash
   docker compose up -d --build
   ```
3. Access the application:
   - **Frontend Web App:** `http://localhost:5173` (or `http://localhost:3000`)
   - **FastAPI Auto-Docs:** `http://localhost:8000/docs`
   - **MinIO Console:** `http://localhost:9001`

---
*Disclaimer: Results are an indicative risk assessment, not legal proof. Always combine with expert forensic analysis for legal proceedings.*
