# 🚀 Quick Start Guide

Get the YouTube Thumbnail Generator running in 5 minutes!

## 📋 Prerequisites

- ✅ Node.js 16+ ([Download](https://nodejs.org))
- ✅ Python 3.9+ ([Download](https://python.org))
- ✅ OpenAI API Key ([Get Here](https://platform.openai.com/api-keys))
- ✅ Git ([Download](https://git-scm.com))

## ⚡ Quick Start (5 minutes)

### Step 1: Clone & Setup
```bash
# Clone repository
git clone https://github.com/your-repo/thumbnail-generator.git
cd thumbnail-generator

# Run setup script
# Windows
setup.bat

# macOS/Linux
bash setup.sh
```

### Step 2: Configure Keys
```bash
# Edit .env file with your OpenAI API key
# Windows: Open with Notepad
notepad .env

# macOS/Linux: Use your editor
nano .env

# Add your key:
# OPENAI_API_KEY=sk-...
```

### Step 3: Start Services

**Terminal 1 - Backend:**
```bash
cd backend

# Activate virtual environment
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Start server
python main.py
# ✅ Server running at http://localhost:8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# ✅ App available at http://localhost:5173
```

### Step 4: Open Browser
```
http://localhost:5173
```

**That's it!** 🎉 Start generating thumbnails!

---

## 🐳 Quick Start with Docker

Even faster - everything in containers!

```bash
# Build and start
docker-compose up --build

# Wait for services to start (~30 seconds)
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
```

---

## 📝 First Thumbnail

1. **Type your idea**:
   ```
   "Tech review of iPhone 15 in futuristic style"
   ```

2. **Select a style**: Cinematic

3. **Add text** (optional): "MUST WATCH"

4. **Click Generate** - Wait 15-30 seconds

5. **Download** or edit further!

---

## 🎯 Try These Examples

### Example 1: Gaming
- Prompt: "Valorant competitive match highlight ace"
- Style: Gaming
- Text: "ACE"

### Example 2: Tech
- Prompt: "Python programming tutorial for beginners"
- Style: Tech
- Text: "LEARN CODING"

### Example 3: Vlog
- Prompt: "Day in my life as a content creator"
- Style: Vlog
- Text: "VLOG"

### Example 4: A/B Testing
- Go to "A/B Testing" tab
- Prompt: "Gaming highlight"
- Generate 3 variants
- Compare CTR scores

---

## ❓ Troubleshooting

### "OpenAI API Key not found"
```
✅ Solution:
1. Check .env file exists in root directory
2. Verify key starts with "sk-"
3. Restart backend server
```

### "Cannot GET http://localhost:5173"
```
✅ Solution:
1. Check frontend terminal shows "VITE v..."
2. Press Ctrl+C and run: npm run dev
3. Wait for "Local: http://localhost:5173"
```

### "Connection refused on port 8000"
```
✅ Solution:
1. Check backend terminal shows "Uvicorn running"
2. In backend folder, run: uvicorn main:app --reload
3. Verify .env has correct paths
```

### "Module not found: openai"
```
✅ Solution:
1. In backend folder, activate venv
2. Run: pip install -r requirements.txt
3. Restart server
```

### Image generation takes 30+ seconds
```
✅ This is normal! DALL-E takes 15-45 seconds.
Try these:
- Check internet connection
- Verify OpenAI API is available
- Use Stable Diffusion (faster but lower quality)
```

---

## 🛠️ Manual Setup (If Script Fails)

### Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate
# Activate (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
python main.py
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## 📚 Next Steps

After running locally:

1. **Create more thumbnails**
   - Try different styles
   - Experiment with text overlays
   - Test A/B variants

2. **Read Documentation**
   - [README.md](README.md) - Full documentation
   - [FEATURES.md](FEATURES.md) - Feature details
   - [API_DOCS.md](API_DOCS.md) - API reference
   - [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment

3. **Customize**
   - Modify styles in `backend/ai/prompt_enhancer.py`
   - Add custom fonts
   - Adjust UI colors in `frontend/tailwind.config.js`

4. **Deploy to Production**
   - Follow [DEPLOYMENT.md](DEPLOYMENT.md)
   - Options: Render, Vercel, AWS, DigitalOcean

---

## 🎬 Video Tutorial (Coming Soon)
- YouTube tutorial showing full workflow
- Best practices for high-CTR thumbnails
- Advanced customization tips

---

## 💬 Get Help

- **Documentation**: See README, FEATURES, API_DOCS
- **Issues**: Check GitHub Issues first
- **Discord**: Join our community server
- **Email**: support@example.com

---

## 🎉 You're All Set!

Happy thumbnail generation! 

**Pro Tips**:
- 📝 Be specific in your prompts (include mood, colors, style)
- 🎨 Use A/B testing to find what works
- 💾 Save successful prompts for re-use  
- 📊 Track CTR of generated thumbnails on YouTube
- 🔄 Iterate based on performance data

---

**Questions?** See [README.md](README.md)  
**Want to contribute?** See Contributing section in README  
**Found a bug?** Open an issue on GitHub  

Happy creating! ⭐
