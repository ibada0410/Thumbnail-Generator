# 🤝 Contributing Guide

Thank you for your interest in contributing! This project welcomes contributions from everyone.

## Getting Started

### 1. Fork & Clone
```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/thumbnail-generator.git
cd thumbnail-generator

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_REPO/thumbnail-generator.git
```

### 2. Setup Development Environment
```bash
# Follow instructions in QUICKSTART.md
bash setup.sh  # or setup.bat on Windows
```

### 3. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

## Code Style

### Python
- Use Black for formatting: `black backend/`
- Follow PEP 8 guidelines
- Type hints for all functions
- Docstrings for all modules/functions

```python
async def enhance_prompt(
    user_prompt: str,
    style: str = "cinematic",
    variant: int = 1
) -> str:
    """
    Enhance user prompt using OpenAI API.
    
    Args:
        user_prompt: Raw user input
        style: Thumbnail style
        variant: Variant number for A/B testing
        
    Returns:
        Enhanced prompt optimized for image generation
    """
    # Implementation
    pass
```

### JavaScript/React
- Use Prettier for formatting: `npm run format`
- Follow ESLint rules
- Component naming: PascalCase
- File naming: match component name

```javascript
// ✅ Good
export default function ThumbnailGenerator({ onGenerate, isLoading }) {
  // Implementation
}

// ❌ Bad
export default function thumbnailGenerator({ onGenerate, isLoading }) {
  // Implementation
}
```

## Testing

### Backend
```bash
cd backend
# Run tests
pytest tests/

# With coverage
pytest --cov=. tests/

# Specific test
pytest tests/test_prompt_enhancer.py -v
```

### Frontend
```bash
cd frontend
# Run tests
npm test

# With coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

**Requirement**: 80%+ code coverage for new features

## Git Workflow

### Commit Messages
Follow Conventional Commits format:

```bash
git commit -m "feat: add text overlay to editor"
git commit -m "fix: resolve image generation timeout"
git commit -m "docs: update API documentation"
git commit -m "refactor: simplify prompt enhancement logic"
git commit -m "test: add tests for style templates"
```

### Before Committing
```bash
# Format code
black backend/
npm run format

# Lint
npm run lint

# Run tests
pytest backend/
npm test
```

## Pull Request Process

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push changes**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create Pull Request**
   - Use template (auto-generated)
   - Describe changes clearly
   - Link related issues
   - Include screenshots if UI changes

4. **PR Template**
   ```markdown
   ## Description
   Brief description of changes
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Documentation
   - [ ] Refactoring
   
   ## How to Test
   Steps to verify...
   
   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Tests added/updated
   - [ ] Documentation updated
   ```

## Issues & Feature Requests

### Reporting Bugs
```markdown
**Describe the bug**
Clear description of what's broken

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Environment**
- OS: [e.g., Windows, macOS]
- Browser: [e.g., Chrome]
- Python version: [e.g., 3.11]
- Node version: [e.g., 18]
```

### Suggesting Features
```markdown
**Is your feature request related to a problem?**
Describe the problem...

**Describe the solution you'd like**
How should it work?

**Describe alternatives you've considered**
Any other approaches?

**Additional context**
Screenshots, designs, etc.
```

## Documentation

When adding features, update:
- [ ] `README.md` - Feature overview
- [ ] `FEATURES.md` - Detailed feature description
- [ ] `API_DOCS.md` - If API changes
- [ ] Code comments - Explain complex logic
- [ ] Docstrings - For all functions

## Project Structure Help

**I want to contribute to...**

- **Backend API logic**: `backend/main.py`
- **Prompt enhancement**: `backend/ai/prompt_enhancer.py`
- **Image generation**: `backend/ai/image_generator.py`
- **Image processing**: `backend/utils/image_processing.py`

- **Frontend UI**: `frontend/src/components/`
- **Styling**: `frontend/src/styles/globals.css` or component files
- **API calls**: Modify axios calls in components or create `frontend/src/api/client.js`

- **Documentation**: `.md` files in root directory
- **Configuration**: `.env.example`, Docker files

## Architecture Decisions

When making significant changes, consider:
- **Performance**: Will it impact user experience?
- **Security**: Are there security implications?
- **Scalability**: Will it scale to 10K+ users?
- **Maintainability**: Is the code easy to understand?

## Common Contributions

### 🐛 Bug Fixes
1. Create issue with bug report
2. Create branch: `git checkout -b fix/bug-description`
3. Fix the bug
4. Add test case
5. Submit PR with link to issue

### ✨ New Features
1. Discuss in issue or create new issue
2. Create branch: `git checkout -b feature/feature-name`
3. Implement feature
4. Add tests (80%+ coverage)
5. Update documentation
6. Submit PR

### 📚 Documentation
1. Create branch: `git checkout -b docs/update-description`
2. Update documentation files
3. Submit PR

### 🎨 UI/UX Improvements
1. Create issue with design/proposal
2. Implement changes
3. Add screenshots to PR
4. Update component documentation

## Review Process

**What reviewers look for:**
- ✅ Code quality and style
- ✅ Test coverage
- ✅ Documentation
- ✅ Performance impact
- ✅ Security implications
- ✅ Backward compatibility

**Timeline:** Usually 2-5 days for feedback

## Development Tips

### Hot Reload
```bash
# Frontend
npm run dev  # Automatically reloads on save

# Backend
# Use --reload flag
uvicorn main:app --reload
```

### Debugging

**Frontend**
- Use React DevTools browser extension
- Console logs: `console.log()` or `debugger`
- Network tab to inspect API calls

**Backend**
- Use print statements or logging
- VSCode debugger: Set breakpoints and press F5
- FastAPI docs: http://localhost:8000/docs

### Database Inspection
```bash
# SQLite (future)
sqlite3 thumbnail_generator.db
> SELECT * FROM users;
```

## Commit Message Examples

```
✅ Good:
- feat: add batch thumbnail generation API endpoint
- fix: resolve prompt enhancement timeout
- docs: add API authentication guide
- refactor: consolidate image processing functions
- test: add comprehensive prompt enhancer tests
- chore: upgrade FastAPI to 0.105.0

❌ Poor:
- update code
- fix stuff
- changes
- asdf
```

## Questions?

- 💬 Ask in GitHub Discussions
- 📧 Email: contributors@example.com
- 🐛 Create an issue for clarification

## Code of Conduct

Be respectful, inclusive, and constructive. We're building together!

---

Thank you for contributing! 🎉

Your contributions make this project better for everyone.
