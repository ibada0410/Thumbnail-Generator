# 📑 Project Navigation Guide

## 🗺️ Quick Navigation

### For Users (First Time)
1. **Start here**: [QUICKSTART.md](QUICKSTART.md) ⚡
2. **Learn features**: [FEATURES.md](FEATURES.md) 🎨
3. **Full documentation**: [README.md](README.md) 📖
4. **Deployment**: [DEPLOYMENT.md](DEPLOYMENT.md) 🚀

### For Developers
1. **Architecture**: [PORTFOLIO.md](PORTFOLIO.md#-technical-architecture) 🏗️
2. **API Reference**: [API_DOCS.md](API_DOCS.md) 📚
3. **Code walkthrough**: Section below ⬇️
4. **Contributing**: [CONTRIBUTING.md](CONTRIBUTING.md) 🤝

### For Recruiters
1. **First impression**: [PORTFOLIO.md](PORTFOLIO.md) 💼
2. **Technical depth**: [PORTFOLIO.md](PORTFOLIO.md#-code-architecture) 🧠
3. **Live demo**: [Link to deployed app]

---

## 📂 Repository Structure

```
thumbnail-generator/
│
├── 📖 DOCUMENTATION FILES
│   ├── README.md              ← Start here (100+ lines, comprehensive)
│   ├── QUICKSTART.md          ← Get running in 5 minutes
│   ├── FEATURES.md            ← All features explained
│   ├── API_DOCS.md            ← API endpoints + examples
│   ├── DEPLOYMENT.md          ← Production deployment guide
│   ├── PORTFOLIO.md           ← For recruiters (technical depth)
│   ├── CONTRIBUTING.md        ← How to contribute
│   └── .env.example           ← Configuration template
│
├── 🖥️ FRONTEND (React)
│   ├── src/
│   │   ├── components/        ← React components
│   │   │   ├── ThumbnailGenerator.jsx    (Main form)
│   │   │   ├── ThumbnailEditor.jsx       (Canvas editor)
│   │   │   ├── ABTestPanel.jsx           (A/B testing)
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── styles/
│   │   │   └── globals.css    ← Tailwind + custom CSS
│   │   ├── App.jsx            ← Main app component
│   │   └── main.jsx           ← Entry point
│   ├── public/                ← Static files
│   ├── package.json           ← Dependencies
│   ├── vite.config.js         ← Vite configuration
│   ├── tailwind.config.js     ← Tailwind configuration
│   ├── postcss.config.js      ← PostCSS configuration
│   └── index.html             ← HTML template
│
├── 🐍 BACKEND (FastAPI)
│   ├── main.py                ← FastAPI application
│   ├── requirements.txt        ← Python dependencies
│   ├── Dockerfile            ← Docker configuration
│   ├── ai/
│   │   ├── __init__.py
│   │   ├── prompt_enhancer.py  ← LLM prompt enhancement
│   │   └── image_generator.py  ← Image API integration
│   └── utils/
│       ├── __init__.py
│       └── image_processing.py ← PIL effects, text overlay
│
├── 🔧 CONFIGURATION
│   ├── docker-compose.yml     ← Docker Compose setup
│   ├── .gitignore            ← Git ignore rules
│   ├── setup.sh              ← macOS/Linux setup
│   └── setup.bat             ← Windows setup
│
└── 📋 Project Config
    ├── .env.example          ← Environment template
    ├── generated_images/     ← Output directory (created at runtime)
    └── logs/                 ← Log files (created at runtime)
```

---

## 🎯 Where to Find Things

### Features vs Implementation

| Feature | Frontend File | Backend File | Config File |
|---------|--------------|-------------|------------|
| Prompt Input | ThumbnailGenerator.jsx | main.py `/generate` | .env |
| Style Selection | ThumbnailGenerator.jsx | prompt_enhancer.py | STYLE_TEMPLATES |
| Text Overlay | ThumbnailEditor.jsx | image_processing.py | - |
| LLM Enhancement | (implicit) | prompt_enhancer.py | .env (OpenAI key) |
| Image Generation | (response handling) | image_generator.py | .env (API key) |
| A/B Testing | ABTestPanel.jsx | main.py `/generate/ab-test` | - |
| CTR Scoring | ABTestPanel.jsx (display) | main.py (calculate_ctr_score) | - |

### Making Changes

**"I want to add a new style"**
1. Edit: `backend/ai/prompt_enhancer.py` → Add to `STYLE_TEMPLATES`
2. Update: `backend/main.py` → /styles endpoint
3. Test in UI

**"I want to change the UI"**
1. Edit: `frontend/src/components/*.jsx`
2. Styling: `frontend/src/styles/globals.css` or inline Tailwind
3. Hot reload auto-applies changes

**"I want to add a text effect"**
1. Edit: `backend/utils/image_processing.py` → Add function
2. Call from: `backend/main.py` → /generate endpoint
3. Expose in: `frontend/src/components/ThumbnailEditor.jsx`

**"I want to integrate a new API"**
1. Add to: `backend/requirements.txt`
2. Create module: `backend/ai/new_service.py`
3. Call from: `backend/main.py` route handlers

---

## 🚀 Getting Started Paths

### Path 1: Run It Locally (5 minutes)
```
1. QUICKSTART.md → Run setup script
2. Start backend & frontend terminals
3. Open http://localhost:5173
4. Generate your first thumbnail! 🎉
```

### Path 2: Understand the Code (30 minutes)
```
1. README.md → Architecture overview
2. FEATURES.md → What each feature does
3. PORTFOLIO.md → Technical decisions
4. Explore: frontend/src/components/ & backend/*.py
```

### Path 3: Deploy to Production (1-2 hours)
```
1. DEPLOYMENT.md → Choose platform
2. Configure environment
3. Push to GitHub
4. Connect to cloud platform
5. Deploy! 🚀
```

### Path 4: Contribute (varies)
```
1. CONTRIBUTING.md → Guidelines
2. Fix a bug or add feature
3. Test locally
4. Submit PR
```

---

## 📚 Documentation Map

```
Your Question              → See This Document
────────────────────────  → ──────────────────
"How do I get started?"    → QUICKSTART.md
"What can it do?"          → FEATURES.md or README.md
"How do I use the API?"    → API_DOCS.md
"How do I deploy?"         → DEPLOYMENT.md
"What's the tech?"         → PORTFOLIO.md or README.md
"How do I contribute?"     → CONTRIBUTING.md
"How do I configure it?"   → .env.example or README Setup
"What's the architecture?" → PORTFOLIO.md or README.md
```

---

## 🔌 Key Configuration Files

### Environment Variables (.env)
```bash
OPENAI_API_KEY=sk-...           # Required
REPLICATE_API_TOKEN=...         # Optional
BACKEND_PORT=8000               # Default
VITE_API_URL=http://localhost:8000  # Frontend API endpoint
```

### Frontend Config (frontend/)
- `vite.config.js` - Build and dev server config
- `tailwind.config.js` - Style customization
- `package.json` - Dependencies and scripts

### Backend Config (backend/)
- `main.py` - FastAPI routes and middleware
- `requirements.txt` - Python packages
- AI templates - `ai/prompt_enhancer.py`

### Container Config
- `docker-compose.yml` - Service orchestration
- `backend/Dockerfile` - Backend image
- `frontend/Dockerfile` - Frontend image

---

## 🧪 Running Tests

### Backend Tests
```bash
cd backend
pytest tests/
# or specific test
pytest tests/test_prompt_enhancer.py -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Integration Tests
```bash
# Full end-to-end flow
npm run test:e2e
```

---

## 🐛 Debugging Guide

### Backend Issues
**Where to look:**
- Logs: `backend/logs/thumbnail_generator.log`
- FastAPI docs: http://localhost:8000/docs
- Error response: Check HTTP status code

**Common fixes:**
```bash
pip install -r requirements.txt  # Missing dependency
python main.py                   # Start server
export OPENAI_API_KEY=sk-...     # Set API key
```

### Frontend Issues
**Where to look:**
- Browser console: F12 → Console tab
- Network tab: Check API requests
- React DevTools: Extension for React debugging

**Common fixes:**
```bash
npm install                       # Missing dependencies
npm run dev                       # Restart dev server
clear .env.local                  # Clear local config
```

---

## 🎓 Learning Resources

### For This Project
- Main README: [README.md](README.md)
- API Docs: [API_DOCS.md](API_DOCS.md)
- Features Deep-dive: [FEATURES.md](FEATURES.md)

### General Resources
- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **OpenAI API**: https://platform.openai.com/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs/

---

## 📞 Support

**I can't find something**
- Check this document (especially "Where to Find Things")
- Search README.md with Ctrl+F
- Look in the relevant .md file for your question

**I found a bug**
- Open an issue on GitHub
- Include error message and steps to reproduce
- See CONTRIBUTING.md for template

**I have a feature idea**
- Open a GitHub discussion or issue
- Describe the feature and why it's useful
- We'll discuss implementation

---

## 🎉 Quick Reference

### Common Commands

```bash
# Setup
bash setup.sh                    # macOS/Linux
setup.bat                        # Windows

# Running locally
cd backend && python main.py     # Backend
cd frontend && npm run dev       # Frontend

# Docker
docker-compose up --build        # Start services

# Testing
pytest backend/tests/            # Python tests
npm test                         # Frontend tests

# Deployment
docker build -t app .            # Build image
npm run build                    # Build frontend

# Formatting
black backend/                   # Format Python
npm run format                   # Format JavaScript
```

---

**Version**: 1.0  
**Last Updated**: 2024  
**Status**: Complete ✅

Need help? See [CONTRIBUTING.md](CONTRIBUTING.md) or open an issue!
