from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env file")

client = genai.Client(api_key=api_key)


@app.route("/ask", methods=["POST"])
def ask_biomindq():

    data = request.get_json()
    question = data.get("question", "").strip()

    if not question:
        return jsonify({"error": "Please enter a question."}), 400

    prompt = f"""
You are BioMindQ, an AI biomedical research assistant.

Answer the following biomedical research question clearly and accurately.

Question:
{question}

Give the response in this structure:

1. Research Overview
2. Key Findings
3. Important Biological Concepts
4. Potential Research Direction
5. Important Note

Keep the explanation understandable for a college student.
Do not invent scientific studies, clinical results, or references.
Clearly state when information is uncertain or requires verification.
"""

    try:
        response = client.models.generate_content(
            model="gemini-3.6-flash",
            contents=prompt
        )

        return jsonify({
            "answer": response.text
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)