"""
Image Generation Module
Handles integration with DALL-E and Stable Diffusion APIs
"""

import os
import logging
import aiofiles
from typing import Optional
from openai import OpenAI
import requests
from pathlib import Path
from datetime import datetime

logger = logging.getLogger(__name__)

# Initialize OpenAI client (will be correctly set after load_dotenv in main.py)
def get_client():
    return OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN")

# Create output directory
OUTPUT_DIR = "generated_images"
Path(OUTPUT_DIR).mkdir(exist_ok=True)

async def generate_image(
    prompt: str,
    style: str = "cinematic",
    size: str = "1280x720",
    use_dalle: Optional[bool] = None
) -> str:
    """
    Generate image using either DALL-E or Stable Diffusion
    
    Args:
        prompt: Enhanced image generation prompt
        style: Thumbnail style
        size: Image size (1280x720 for YouTube thumbnails)
        use_dalle: Force DALL-E if True, SD if False, or use env config if None
        
    Returns:
        Path to generated image file
    """
    try:
        # Determine provider from argument or environment
        if use_dalle is None:
            provider = os.getenv("IMAGE_GENERATION_PROVIDER", "dalle").lower()
            use_dalle = provider == "dalle"
            
        if use_dalle:
            return await _generate_with_dalle(prompt, size)
        else:
            return await _generate_with_stable_diffusion(prompt, size)
    except Exception as e:
        logger.error(f"Error generating image: {str(e)}")
        raise

async def _generate_with_dalle(prompt: str, size: str = "1280x720") -> str:
    """Generate image using OpenAI DALL-E API"""
    try:
        logger.info(f"Generating image with DALL-E: {prompt[:100]}...")
        
        # DALL-E supports specific sizes
        dalle_size = "1024x1024"  # DALL-E 3 doesn't support 1280x720 directly
        
        client = get_client()
        response = client.images.generate(
            prompt=prompt,
            n=1,
            size=dalle_size,
            quality="hd",
            style="vivid"
        )
        
        image_url = response.data[0].url
        
        # Download and save image
        image_data = requests.get(image_url).content
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"dalle_{timestamp}.png"
        filepath = os.path.join(OUTPUT_DIR, filename)
        
        async with aiofiles.open(filepath, 'wb') as f:
            await f.write(image_data)
        
        logger.info(f"Image saved: {filepath}")
        return filepath
        
    except Exception as e:
        logger.error(f"DALL-E generation error: {str(e)}")
        raise

async def _generate_with_stable_diffusion(prompt: str, size: str) -> str:
    """Generate image using Stable Diffusion via Replicate API"""
    try:
        logger.info(f"Generating image with Stable Diffusion: {prompt[:100]}...")
        
        # For production, you would use Replicate's API
        # This is a placeholder implementation
        
        height, width = map(int, size.split('x')[::-1])
        
        # Mock response (replace with actual Replicate API call)
        logger.warning("Stable Diffusion generation not configured. Using mock response.")
        
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"sd_{timestamp}.png"
        filepath = os.path.join(OUTPUT_DIR, filename)
        
        # In production, save actual generated image here
        # For now, create a placeholder
        from PIL import Image
        img = Image.new('RGB', (1280, 720), color=(73, 109, 137))
        img.save(filepath)
        
        logger.info(f"Image generated: {filepath}")
        return filepath
        
    except Exception as e:
        logger.error(f"Stable Diffusion generation error: {str(e)}")
        raise

async def generate_batch_images(prompts: list, style: str = "cinematic") -> list:
    """
    Generate multiple images in batch
    
    Args:
        prompts: List of prompts to generate
        style: Thumbnail style
        
    Returns:
        List of generated image paths
    """
    paths = []
    for prompt in prompts:
        try:
            path = await generate_image(prompt, style)
            paths.append(path)
        except Exception as e:
            logger.error(f"Batch generation error: {str(e)}")
    
    return paths
