# API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication
Currently, the API is open (no authentication required). For production deployment, implement JWT or API key authentication.

---

## Endpoints

### 1. Health Check
**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "status": "ok",
  "service": "thumbnail-generator"
}
```

**Example:**
```bash
curl http://localhost:8000/health
```

---

### 2. Get Available Styles
**GET** `/styles`

Retrieve all available thumbnail styles.

**Response:**
```json
{
  "styles": [
    {
      "id": "gaming",
      "name": "Gaming",
      "description": "High-energy, neon colors, dynamic"
    },
    {
      "id": "tech",
      "name": "Tech",
      "description": "Modern, clean, professional"
    },
    {
      "id": "vlog",
      "name": "Vlog",
      "description": "Casual, vibrant, friendly"
    },
    {
      "id": "cinematic",
      "name": "Cinematic",
      "description": "Epic, dramatic, high-production"
    },
    {
      "id": "minimal",
      "name": "Minimal",
      "description": "Simple, elegant, clean"
    },
    {
      "id": "educational",
      "name": "Educational",
      "description": "Clear, informative, organized"
    }
  ]
}
```

**Example:**
```bash
curl http://localhost:8000/styles
```

---

### 3. Generate Thumbnail
**POST** `/generate`

Generate a single thumbnail from a prompt.

**Request Body:**
```json
{
  "prompt": "Tech review of iPhone 15 in futuristic style",
  "style": "cinematic",
  "text_overlay": "MUST WATCH",
  "font_color": "#ffffff",
  "use_enhancement": true
}
```

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| prompt | string | Yes | Your video idea or thumbnail description |
| style | string | No | Thumbnail style (default: "cinematic") |
| text_overlay | string | No | Optional text to overlay on thumbnail |
| font_color | string | No | Hex color for text (default: "#ffffff") |
| use_enhancement | boolean | No | Use LLM to enhance prompt (default: true) |

**Response:**
```json
{
  "image_url": "/images/dalle_20240101_120000.png",
  "enhanced_prompt": "High-energy iPhone 15 review in futuristic setting with cutting-edge design, neon accents, sleek modern aesthetic, professional product photography style, 4K quality, cinematic lighting",
  "style": "cinematic"
}
```

**Status Codes:**
- 200: Success
- 400: Invalid request
- 500: Server error

**Example:**
```bash
curl -X POST http://localhost:8000/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Gaming highlight Valorant ace",
    "style": "gaming",
    "text_overlay": "ACE",
    "use_enhancement": true
  }'
```

**cURL Example (Complete):**
```bash
curl -X POST http://localhost:8000/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Unboxing latest gaming keyboard with RGB lights",
    "style": "gaming",
    "text_overlay": "SETUP TOUR",
    "font_color": "#00FF00",
    "use_enhancement": true
  }' | jq .
```

---

### 4. Generate A/B Test Variants
**POST** `/generate/ab-test`

Generate multiple thumbnail variants for A/B testing.

**Request Body:**
```json
{
  "prompt": "Gaming highlight Fortnite victory",
  "style": "gaming",
  "num_variants": 3
}
```

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| prompt | string | Yes | Your video idea |
| style | string | No | Thumbnail style (default: "cinematic") |
| num_variants | integer | No | Number of variants to generate (2-4, default: 2) |

**Response:**
```json
{
  "original_prompt": "Gaming highlight Fortnite victory",
  "num_variants": 3,
  "variants": [
    {
      "variant_id": 1,
      "image_url": "/images/dalle_20240101_120001.png",
      "enhanced_prompt": "High-energy Fortnite victory scene...",
      "ctr_score": 0.87
    },
    {
      "variant_id": 2,
      "image_url": "/images/dalle_20240101_120002.png",
      "enhanced_prompt": "Epic Fortnite winning moment with focus on text...",
      "ctr_score": 0.91
    },
    {
      "variant_id": 3,
      "image_url": "/images/dalle_20240101_120003.png",
      "enhanced_prompt": "Fortnite victory royale minimalist composition...",
      "ctr_score": 0.78
    }
  ]
}
```

**Example:**
```bash
curl -X POST http://localhost:8000/generate/ab-test \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Product unboxing latest tech gadget",
    "style": "tech",
    "num_variants": 4
  }' | jq .
```

---

### 5. Enhance Prompt
**POST** `/enhance-prompt`

Get LLM-enhanced prompt without generating image.

**Request Body:**
```json
{
  "prompt": "gaming thumbnail",
  "style": "gaming"
}
```

**Response:**
```json
{
  "enhanced_prompt": "High-energy gaming thumbnail with intense action, bold purple and cyan neon lighting, dynamic composition, dramatic expression, professional gaming aesthetic, 4K quality, YouTube optimized"
}
```

**Example:**
```bash
curl -X POST http://localhost:8000/enhance-prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "tech tutorial", "style": "tech"}'
```

---

### 6. Retrieve Generated Image
**GET** `/images/{filename}`

Get a previously generated image.

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| filename | string | Image filename from generation response |

**Response:** Image file (PNG)

**Example:**
```bash
curl http://localhost:8000/images/dalle_20240101_120000.png -o thumbnail.png
```

---

## Error Handling

The API returns errors in the following format:

```json
{
  "detail": "Error message describing what went wrong"
}
```

### Common Errors

**400 Bad Request**
```json
{
  "detail": "Invalid style 'nonexistent'"
}
```

**500 Internal Server Error**
```json
{
  "detail": "OpenAI API error: Rate limit exceeded"
}
```

---

## Rate Limiting

Currently no rate limiting. For production, implement:
- 100 requests per minute per IP
- 1000 requests per hour per API key

---

## Rate Limits (Future)

Once implemented:
- Burst: 10 requests/second
- Sustained: 100 requests/minute
- Daily limit: 10,000 requests

Response when rate limited:
```json
{
  "detail": "Rate limit exceeded. Retry after 60 seconds"
}
```

---

## Examples

### Python
```python
import requests

# Single thumbnail
response = requests.post(
    'http://localhost:8000/generate',
    json={
        'prompt': 'Gaming montage highlight reel',
        'style': 'gaming',
        'text_overlay': 'INSANE',
        'use_enhancement': True
    }
)

data = response.json()
print(f"Image: {data['image_url']}")
print(f"Prompt: {data['enhanced_prompt']}")

# Download image
img_response = requests.get(f"http://localhost:8000{data['image_url']}")
with open('thumbnail.png', 'wb') as f:
    f.write(img_response.content)
```

### JavaScript/Node.js
```javascript
const axios = require('axios');
const fs = require('fs');

// Generate thumbnail
const response = await axios.post(
  'http://localhost:8000/generate',
  {
    prompt: 'Educational tutorial on machine learning',
    style: 'educational',
    text_overlay: 'LEARN NOW',
    use_enhancement: true
  }
);

console.log('Enhanced prompt:', response.data.enhanced_prompt);

// Download image
const imageResponse = await axios.get(
  `http://localhost:8000${response.data.image_url}`,
  { responseType: 'arraybuffer' }
);

fs.writeFileSync('thumbnail.png', imageResponse.data);
```

### JavaScript/Fetch
```javascript
// Generate A/B test
async function generateABTest() {
  const response = await fetch('http://localhost:8000/generate/ab-test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: 'Cooking recipe video',
      style: 'vlog',
      num_variants: 3
    })
  });

  const data = await response.json();
  
  data.variants.forEach(variant => {
    console.log(`Variant ${variant.variant_id}: CTR ${variant.ctr_score}`);
  });
}
```

---

## WebSocket Support (Future)

For real-time generation updates:
```javascript
const ws = new WebSocket('ws://localhost:8000/ws/generate');

ws.onmessage = (event) => {
  console.log('Progress:', event.data);
  // {
  //   "status": "processing",
  //   "step": "enhancing_prompt",
  //   "progress": 25
  // }
};
```

---

## Pagination (Future)

For list endpoints:
```bash
curl 'http://localhost:8000/images?page=1&limit=10'
```

---

## Data Models

### ThumbnailRequest
```python
class ThumbnailRequest(BaseModel):
    prompt: str  # Required
    style: Optional[str] = "cinematic"
    text_overlay: Optional[str] = None
    font_color: str = "#ffffff"
    use_enhancement: bool = True
```

### ThumbnailResponse
```python
class ThumbnailResponse(BaseModel):
    image_url: str
    enhanced_prompt: str
    style: str
```

### Variant
```python
class Variant(BaseModel):
    variant_id: int
    image_url: str
    enhanced_prompt: str
    ctr_score: float
```

---

## Testing the API

### Using Postman
1. Import the endpoints from this documentation
2. Set environment variable `BASE_URL = http://localhost:8000`
3. Create requests for each endpoint
4. Save as collection for team sharing

### Using Thunder Client (VS Code)
1. Open Thunder Client extension
2. Create new request
3. Enter endpoint URL
4. Set headers and body
5. Send request

### Using cURL
See examples throughout this documentation.

---

## Support

For API issues:
- Check logs: `backend/logs/thumbnail_generator.log`
- Verify OpenAI API key is valid
- Check internet connection
- Review error message in response

---

Generated: 2024
API Version: 1.0
