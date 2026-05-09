# 🚀 AI YouTube Thumbnail Generator

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-v1.3-412991?logo=openai)](https://openai.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A high-performance, full-stack application that leverages Artificial Intelligence to transform simple video ideas into high-click-through-rate (CTR) YouTube thumbnails. Featuring automated prompt engineering, real-time editing, and A/B variant generation.

---

## ✨ Key Features

### 🎨 Intelligent Generation
*   **Prompt-to-Thumbnail**: Convert raw ideas into professional 1280×720 thumbnails.
*   **AI Prompt Enhancement**: Automatically optimizes user input into descriptive, high-quality image generation prompts using GPT-3.5/4.
*   **Multi-Model Support**: Native integration with **DALL-E 3** and fallback support for **DALL-E 2** and **Stable Diffusion**.

### 🛠️ Professional Suite
*   **6 Predefined Styles**: Gaming, Tech, Vlog, Cinematic, Minimal, and Educational.
*   **Live Canvas Editor**: Fine-tune your thumbnails with custom text overlays, shadow effects, and font styling.
*   **A/B Testing Panel**: Generate multiple variants and compare AI-predicted CTR scores to maximize performance.

---

## 🏗️ Technical Architecture

```mermaid
graph TD
    User([User]) --> Frontend[React + Vite + Tailwind]
    Frontend --> API[FastAPI Backend]
    
    subgraph "Backend Engine"
    API --> Logic[Main Logic]
    Logic --> PE[AI Prompt Enhancer]
    Logic --> IG[Image Generator]
    Logic --> IP[Image Processor]
    end
    
    PE --> OpenAI[OpenAI GPT API]
    IG --> DALLE[OpenAI DALL-E 3]
    IG --> SD[Stable Diffusion]
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide Icons, Axios |
| **Backend** | FastAPI, Uvicorn, Pydantic, Python-dotenv |
| **AI / ML** | OpenAI API (GPT-3.5/4, DALL-E 3), Replicate (Stable Diffusion) |
| **Imaging** | Pillow (PIL), Canvas API |

---

## 🚀 Getting Started

### 📋 Prerequisites
*   **Node.js**: v16+
*   **Python**: v3.9+
*   **API Keys**: OpenAI API Key (required)

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/thumbnail-generator.git
cd thumbnail-generator

# Setup Backend
cd backend
python -m venv venv
./venv/Scripts/activate  # Windows
source venv/bin/activate # macOS/Linux
pip install -r requirements.txt

# Setup Frontend
cd ../frontend
npm install
```

### 2. Configuration
Create a `.env` file in the `backend/` directory (or use the one in the root):
```env
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-3.5-turbo
IMAGE_GENERATION_PROVIDER=dalle
```

### 3. Run the App

**Terminal 1 (Backend)**:
```bash
cd backend
python main.py
```

**Terminal 2 (Frontend)**:
```bash
cd frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📂 Project Structure

```text
thumbnail-generator/
├── backend/                # FastAPI Application
│   ├── ai/                 # AI Integration (Prompting, Image Gen)
│   ├── utils/              # Image Processing Utilities
│   ├── generated_images/   # Local Cache for Generated Files
│   └── main.py             # Server Entry Point
├── frontend/               # React Application
│   ├── src/                # UI Source Code
│   ├── public/             # Static Assets
│   └── vite.config.js      # Build Configuration
├── docker-compose.yml      # Container Orchestration
└── .env.example            # Environment Template
```

---

## 📊 CTR Optimization Scoring
The system uses a heuristic model (upgradable to ML) to score thumbnails based on:
1.  **Text Readability**: Contrast and font size analysis.
2.  **Visual Impact**: Color saturation and brightness optimization.
3.  **Composition**: Rule of thirds and focal point detection.
4.  **Style Match**: Adherence to industry-specific design trends.

---

## 🤝 Contributing
Contributions make the open-source community an amazing place to learn and create.
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License
Distributed under the MIT License. See `LICENSE` for more information.

---

**Made with ❤️ for Content Creators**
*Questions? Open an issue or join our community!*
