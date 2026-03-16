"""
AI Report Analysis using Google Gemini API
"""
import os
import json
import google.generativeai as genai

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-pro")


ANALYSIS_PROMPT = """
You are a highly experienced medical AI assistant analyzing a patient's blood test report.

Patient Information:
- Name: {name}
- Age: {age} years
- Gender: {gender}
- Height: {height} cm
- Weight: {weight} kg
- BMI: {bmi:.1f}
- Food Preference: {food_preference}

Blood Report Data (extracted via OCR):
{report_text}

Please analyze this blood report comprehensively and return a JSON response with the following structure:

{{
  "health_score": <integer 0-100>,
  "summary": "<2-3 sentence plain-language summary of overall health>",
  "risk_level": "<Low|Moderate|High>",
  "abnormal_markers": [
    {{
      "name": "<marker name>",
      "value": "<patient value>",
      "unit": "<unit>",
      "normal_range": "<normal range>",
      "status": "<high|low|borderline>",
      "explanation": "<plain English explanation>"
    }}
  ],
  "health_risks": [
    {{
      "condition": "<condition name>",
      "likelihood": "<Low|Moderate|High>",
      "explanation": "<brief explanation>"
    }}
  ],
  "lifestyle_recommendations": [
    "<recommendation 1>",
    "<recommendation 2>"
  ],
  "diet_plan": {{
    "daily_calories": <integer>,
    "protein_g": <integer>,
    "carbs_g": <integer>,
    "fat_g": <integer>,
    "fiber_g": <integer>,
    "water_L": <float>,
    "foods_to_eat": ["<food>"],
    "foods_to_avoid": ["<food>"],
    "supplements_recommended": ["<supplement>"]
  }},
  "weekly_meal_plan": {{
    "Monday": {{
      "breakfast": "<meal>",
      "lunch": "<meal>",
      "dinner": "<meal>",
      "snacks": "<snack>"
    }},
    "Tuesday": {{ ... }},
    "Wednesday": {{ ... }},
    "Thursday": {{ ... }},
    "Friday": {{ ... }},
    "Saturday": {{ ... }},
    "Sunday": {{ ... }}
  }}
}}

Be specific, medically accurate, and tailor everything to the patient's profile and food preference .
Return ONLY valid JSON, no other text.
"""


async def analyze_blood_report(
    report_text: str,
    user_profile: dict
) -> dict:
    """
    Send report text + user profile to Gemini for analysis.
    Returns structured JSON response.
    """
    bmi = user_profile["weight"] / ((user_profile["height"] / 100) ** 2)

    prompt = ANALYSIS_PROMPT.format(
        name=user_profile.get("name", "Patient"),
        age=user_profile.get("age", "Unknown"),
        gender=user_profile.get("gender", "Unknown"),
        height=user_profile.get("height", 170),
        weight=user_profile.get("weight", 70),
        bmi=bmi,
        food_preference=user_profile.get("food_preference", "veg"),
        report_text=report_text[:8000],  # truncate to avoid token limit
    )

    response = model.generate_content(prompt)
    raw = response.text.strip()

    # Strip markdown code blocks if present
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw)


async def generate_diet_plan_only(user_profile: dict) -> dict:
    """
    Generate a diet plan without a blood report (profile-based).
    """
    bmi = user_profile["weight"] / ((user_profile["height"] / 100) ** 2)

    prompt = f"""
    Generate a personalized 7-day diet plan in JSON for:
    Age: {user_profile['age']}, Gender: {user_profile['gender']},
    BMI: {bmi:.1f}, Food Preference: {user_profile['food_preference']}

    Return JSON with keys: daily_calories, protein_g, carbs_g, fat_g,
    foods_to_eat (list), foods_to_avoid (list), weekly_meal_plan (Mon-Sun with breakfast/lunch/dinner/snacks).
    Return ONLY valid JSON.
    """

    response = model.generate_content(prompt)
    raw = response.text.strip().lstrip("```json").rstrip("```")
    return json.loads(raw)
