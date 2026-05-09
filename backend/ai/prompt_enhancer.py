"""
Prompt Enhancement Module
Transforms user prompts into optimized image generation prompts using LLM
"""

import os
import logging
from typing import Optional
from openai import OpenAI

logger = logging.getLogger(__name__)

# Initialize OpenAI client (will be correctly set after load_dotenv in main.py)
def get_client():
    return OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

STYLE_TEMPLATES = {
    "gaming": """Transform this into a high-energy gaming thumbnail prompt:
    - High-energy, intense emotions
    - Neon lighting and vibrant colors (purple, cyan, red)
    - Dynamic composition with action-oriented elements
    - Dramatic expressions and bold gestures
    - Professional gaming thumbnail aesthetic
    - 4K quality, cinematic lighting""",
    
    "tech": """Transform this into a modern tech thumbnail prompt:
    - Clean, professional aesthetics
    - Minimalist design with strategic color accents
    - Modern UI elements or tech imagery
    - Professional lighting
    - Sleek, contemporary style
    - Clear focus and organized composition
    - 4K quality""",
    
    "vlog": """Transform this into a casual vlog thumbnail prompt:
    - Vibrant, engaging colors
    - Friendly and approachable
    - Expressive character or face (if applicable)
    - Warm lighting
    - Casual but polished aesthetic
    - Eye-catching elements
    - 4K quality""",
    
    "cinematic": """Transform this into an epic cinematic thumbnail prompt:
    - Dramatic and professional cinematography
    - Epic scale and composition
    - Cinematic lighting and color grading
    - High production value
    - Emotional impact
    - Hollywood-quality imagery
    - 4K cinematic quality""",
    
    "minimal": """Transform this into a minimalist thumbnail prompt:
    - Clean, simple composition
    - Limited color palette (2-3 colors maximum)
    - Elegant and sophisticated
    - Focus on typography and white space
    - Subtle lighting
    - Modern and contemporary
    - 4K quality""",
    
    "educational": """Transform this into an educational thumbnail prompt:
    - Clear and informative design
    - Professional and trustworthy aesthetic
    - Organized visual hierarchy
    - Supporting graphics or charts
    - Clean typography
    - Engaging but not overly complex
    - 4K quality"""
}

async def enhance_prompt(user_prompt: str, style: str = "cinematic", variant: int = 1) -> str:
    """
    Enhance a user prompt using OpenAI's GPT API
    
    Args:
        user_prompt: Raw user input prompt
        style: Thumbnail style (gaming, tech, vlog, etc.)
        variant: Variant number for A/B testing (influences diversity)
        
    Returns:
        Enhanced prompt optimized for image generation
    """
    try:
        style_template = STYLE_TEMPLATES.get(style, STYLE_TEMPLATES["cinematic"])
        
        # Variant instruction for diversity in A/B testing
        variant_instruction = ""
        if variant == 2:
            variant_instruction = "\nMake this variant focus more on bold typography and text elements."
        elif variant == 3:
            variant_instruction = "\nMake this variant more minimalist with emphasis on negative space."
        elif variant == 4:
            variant_instruction = "\nMake this variant feature more people/faces and emotional expressions."
        
        prompt_message = f"""{style_template}

User idea: "{user_prompt}"{variant_instruction}

Create a single, detailed image generation prompt (2-3 sentences max) that:
1. Is optimized for YouTube thumbnail CTR
2. Includes specific visual elements and colors
3. Maintains the user's original intent
4. Is ready for image generation APIs like DALL-E or Stable Diffusion

Respond with ONLY the enhanced prompt, no explanations."""
        
        client = get_client()
        model = os.getenv("OPENAI_MODEL", "gpt-3.5-turbo")
        response = client.chat.completions.create(
            model=model,
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert YouTube thumbnail designer who specializes in creating prompts for AI image generators that maximize click-through rates."
                },
                {
                    "role": "user",
                    "content": prompt_message
                }
            ],
            temperature=0.7 if variant == 1 else 0.8,  # Higher temp for variants
            max_tokens=150
        )
        
        enhanced = response.choices[0].message.content.strip()
        logger.info(f"Enhanced prompt for variant {variant}: {enhanced[:100]}...")
        return enhanced
        
    except Exception as e:
        logger.error(f"Error enhancing prompt: {str(e)}")
        # Fallback: return a basic enhanced version
        return f"{user_prompt}, professional thumbnail style, YouTube optimized, high quality, 4K"

async def suggest_title_text(prompt: str, style: str = "cinematic") -> str:
    """
    Suggest clickbait-optimized title text for the thumbnail
    
    Args:
        prompt: Original user prompt or video idea
        style: Thumbnail style
        
    Returns:
        Suggested title text
    """
    try:
        client = get_client()
        model = os.getenv("OPENAI_MODEL", "gpt-3.5-turbo")
        response = client.chat.completions.create(
            model=model,
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert in YouTube titles and thumbnails. Suggest short, impactful text (1-3 words) that would work as a thumbnail header and maximize CTR."
                },
                {
                    "role": "user",
                    "content": f"For this video idea: '{prompt}' with style '{style}', suggest 3 short clickbait-optimized title options. Return as comma-separated list."
                }
            ],
            temperature=0.9,
            max_tokens=100
        )
        
        suggestions = response.choices[0].message.content.strip()
        first_suggestion = suggestions.split(",")[0].strip().upper()
        return first_suggestion
        
    except Exception as e:
        logger.error(f"Error suggesting title: {str(e)}")
        return "MUST WATCH"
