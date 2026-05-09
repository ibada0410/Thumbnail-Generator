"""
Image Processing Module
Handles text overlays, resizing, and post-processing
"""

import os
import logging
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
from datetime import datetime

logger = logging.getLogger(__name__)

OUTPUT_DIR = "generated_images"
Path(OUTPUT_DIR).mkdir(exist_ok=True)

def add_text_overlay(
    image_path: str,
    text: str,
    font_size: int = 60,
    font_color: str = "#ffffff",
    shadow: bool = True,
    shadow_offset: int = 3,
    position: tuple = None
) -> str:
    """
    Add text overlay to image
    
    Args:
        image_path: Path to source image
        text: Text to overlay
        font_size: Font size in pixels
        font_color: Text color (hex)
        shadow: Add shadow effect
        shadow_offset: Shadow offset in pixels
        position: (x, y) position, defaults to center
        
    Returns:
        Path to processed image
    """
    try:
        logger.info(f"Adding text overlay: {text}")
        
        # Open image
        img = Image.open(image_path)
        draw = ImageDraw.Draw(img)
        
        # Load font (use default if custom font not available)
        try:
            font = ImageFont.truetype("arial.ttf", font_size)
        except:
            font = ImageFont.load_default()
        
        # Get image dimensions
        img_width, img_height = img.size
        
        # Calculate default position (center)
        if position is None:
            bbox = draw.textbbox((0, 0), text, font=font)
            text_width = bbox[2] - bbox[0]
            text_height = bbox[3] - bbox[1]
            x = (img_width - text_width) // 2
            y = img_height - text_height - 20  # Bottom center with margin
            position = (x, y)
        
        # Convert hex color to RGB
        rgb_color = tuple(int(font_color.lstrip('#')[i:i+2], 16) for i in (0, 2, 4))
        
        # Draw shadow if enabled
        if shadow:
            shadow_color = (0, 0, 0)
            draw.text(
                (position[0] + shadow_offset, position[1] + shadow_offset),
                text,
                font=font,
                fill=shadow_color
            )
        
        # Draw main text
        draw.text(position, text, font=font, fill=rgb_color)
        
        # Save processed image
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"overlay_{timestamp}.png"
        output_path = os.path.join(OUTPUT_DIR, output_filename)
        
        img.save(output_path)
        logger.info(f"Text overlay added: {output_path}")
        
        return output_path
        
    except Exception as e:
        logger.error(f"Error adding text overlay: {str(e)}")
        raise

def resize_image(
    image_path: str,
    target_size: tuple = (1280, 720),
    maintain_aspect: bool = True
) -> str:
    """
    Resize image to target dimensions
    
    Args:
        image_path: Path to source image
        target_size: Target (width, height)
        maintain_aspect: Maintain aspect ratio (pad if needed)
        
    Returns:
        Path to resized image
    """
    try:
        logger.info(f"Resizing image to {target_size}")
        
        img = Image.open(image_path)
        
        if maintain_aspect:
            img.thumbnail(target_size, Image.Resampling.LANCZOS)
            
            # Create new image with target size and paste resized image
            background = Image.new('RGB', target_size, (255, 255, 255))
            offset = (
                (target_size[0] - img.width) // 2,
                (target_size[1] - img.height) // 2
            )
            background.paste(img, offset)
            img = background
        else:
            img = img.resize(target_size, Image.Resampling.LANCZOS)
        
        # Save resized image
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"resized_{timestamp}.png"
        output_path = os.path.join(OUTPUT_DIR, output_filename)
        
        img.save(output_path)
        logger.info(f"Image resized: {output_path}")
        
        return output_path
        
    except Exception as e:
        logger.error(f"Error resizing image: {str(e)}")
        raise

def add_glow_effect(
    image_path: str,
    glow_color: str = "#ffffff",
    glow_radius: int = 10
) -> str:
    """
    Add glow/halo effect to image
    
    Args:
        image_path: Path to source image
        glow_color: Glow color (hex)
        glow_radius: Radius of glow effect
        
    Returns:
        Path to processed image
    """
    try:
        logger.info(f"Adding glow effect")
        
        from PIL import ImageFilter
        
        img = Image.open(image_path)
        
        # Convert hex to RGB
        rgb_color = tuple(int(glow_color.lstrip('#')[i:i+2], 16) for i in (0, 2, 4))
        
        # Create glow layer
        glow = Image.new('RGBA', img.size, (0, 0, 0, 0))
        glow_draw = ImageDraw.Draw(glow)
        
        # Draw filled rectangle with glow color
        glow_draw.rectangle([(0, 0), img.size], fill=(*rgb_color, 30))
        
        # Apply blur
        glow = glow.filter(ImageFilter.GaussianBlur(glow_radius))
        
        # Composite
        img = img.convert('RGBA')
        img = Image.alpha_composite(glow, img)
        
        # Save
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"glow_{timestamp}.png"
        output_path = os.path.join(OUTPUT_DIR, output_filename)
        
        img = img.convert('RGB')
        img.save(output_path)
        logger.info(f"Glow effect added: {output_path}")
        
        return output_path
        
    except Exception as e:
        logger.error(f"Error adding glow effect: {str(e)}")
        raise

def create_composite_image(
    base_image_path: str,
    overlay_elements: list,
    output_size: tuple = (1280, 720)
) -> str:
    """
    Create composite image with multiple elements
    
    Args:
        base_image_path: Path to base image
        overlay_elements: List of dicts with {'type': 'text'|'image', 'content': ...}
        output_size: Output image size
        
    Returns:
        Path to composite image
    """
    try:
        logger.info("Creating composite image")
        
        img = Image.open(base_image_path).convert('RGB')
        img = img.resize(output_size, Image.Resampling.LANCZOS)
        
        # Apply overlays
        for element in overlay_elements:
            if element.get('type') == 'text':
                # Text overlay would go here
                pass
            elif element.get('type') == 'image':
                # Image overlay would go here
                pass
        
        # Save composite
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        output_filename = f"composite_{timestamp}.png"
        output_path = os.path.join(OUTPUT_DIR, output_filename)
        
        img.save(output_path)
        logger.info(f"Composite image created: {output_path}")
        
        return output_path
        
    except Exception as e:
        logger.error(f"Error creating composite image: {str(e)}")
        raise
