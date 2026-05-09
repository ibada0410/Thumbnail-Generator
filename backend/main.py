"""
AI YouTube Thumbnail Generator Backend
FastAPI server for handling image generation and AI enhancement
"""

from fastapi import FastAPI, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import logging
from pydantic import BaseModel
from typing import Optional
import os
import sys
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables at the very beginning
load_dotenv()

# Add parent directory to path for imports
sys.path.insert(0, str(Path(__file__).parent))

from ai.prompt_enhancer import enhance_prompt
from ai.image_generator import generate_image
from utils.image_processing import add_text_overlay, resize_image

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Thumbnail Generator API",
    description="AI-powered YouTube thumbnail generation",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class ThumbnailRequest(BaseModel):
    prompt: str
    style: Optional[str] = "cinematic"
    text_overlay: Optional[str] = None
    font_color: str = "#ffffff"
    use_enhancement: bool = True

class ThumbnailResponse(BaseModel):
    image_url: str
    enhanced_prompt: str
    style: str

class ABTestRequest(BaseModel):
    prompt: str
    style: Optional[str] = "cinematic"
    num_variants: int = 2

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "thumbnail-generator"}

@app.post("/generate", response_model=ThumbnailResponse)
async def generate_thumbnail(request: ThumbnailRequest):
    """
    Generate a single thumbnail from a prompt
    
    Args:
        request: ThumbnailRequest containing prompt and options
        
    Returns:
        ThumbnailResponse with generated image URL and enhanced prompt
    """
    try:
        logger.info(f"Generating thumbnail for prompt: {request.prompt}")
        
        # Enhance prompt using LLM if requested
        enhanced_prompt = request.prompt
        if request.use_enhancement:
            enhanced_prompt = await enhance_prompt(request.prompt, request.style)
            logger.info(f"Enhanced prompt: {enhanced_prompt}")
        
        # Generate image
        image_path = await generate_image(
            enhanced_prompt,
            style=request.style,
            size="1280x720"
        )
        
        # Add text overlay if provided
        if request.text_overlay:
            image_path = add_text_overlay(
                image_path,
                request.text_overlay,
                font_color=request.font_color
            )
        
        logger.info(f"Thumbnail generated successfully: {image_path}")
        
        return ThumbnailResponse(
            image_url=f"/images/{os.path.basename(image_path)}",
            enhanced_prompt=enhanced_prompt,
            style=request.style
        )
        
    except Exception as e:
        logger.error(f"Error generating thumbnail: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate/ab-test")
async def generate_ab_test_thumbnails(request: ABTestRequest):
    """
    Generate multiple thumbnail variants for A/B testing
    
    Args:
        request: ABTestRequest with prompt and number of variants
        
    Returns:
        List of generated variants with metadata
    """
    try:
        logger.info(f"Generating {request.num_variants} A/B test variants")
        
        variants = []
        for i in range(request.num_variants):
            enhanced_prompt = await enhance_prompt(request.prompt, request.style, variant=i+1)
            image_path = await generate_image(enhanced_prompt, style=request.style)
            
            variants.append({
                "variant_id": i + 1,
                "image_url": f"/images/{os.path.basename(image_path)}",
                "enhanced_prompt": enhanced_prompt,
                "ctr_score": calculate_ctr_score(enhanced_prompt)  # Mock CTR scoring
            })
        
        return {
            "original_prompt": request.prompt,
            "num_variants": len(variants),
            "variants": variants
        }
        
    except Exception as e:
        logger.error(f"Error generating A/B test: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/images/{filename}")
async def get_image(filename: str):
    """Serve generated images"""
    file_path = os.path.join("generated_images", filename)
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="image/png")
    raise HTTPException(status_code=404, detail="Image not found")

@app.get("/styles")
async def get_available_styles():
    """Get list of available thumbnail styles"""
    styles = [
        {"id": "gaming", "name": "Gaming", "description": "High-energy, neon colors, dynamic"},
        {"id": "tech", "name": "Tech", "description": "Modern, clean, professional"},
        {"id": "vlog", "name": "Vlog", "description": "Casual, vibrant, friendly"},
        {"id": "cinematic", "name": "Cinematic", "description": "Epic, dramatic, high-production"},
        {"id": "minimal", "name": "Minimal", "description": "Simple, elegant, clean"},
        {"id": "educational", "name": "Educational", "description": "Clear, informative, organized"},
    ]
    return {"styles": styles}

def calculate_ctr_score(prompt: str) -> float:
    """
    Mock CTR scoring function
    In production, this would use ML model trained on successful thumbnails
    """
    import random
    return round(random.uniform(0.65, 0.95), 2)

class EnhancePromptRequest(BaseModel):
    prompt: str
    style: Optional[str] = "cinematic"

@app.post("/enhance-prompt")
async def enhance_prompt_endpoint(request: EnhancePromptRequest):
    """Enhance a prompt using LLM"""
    enhanced = await enhance_prompt(request.prompt, request.style)
    return {"enhanced_prompt": enhanced}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
