from flask import Flask, render_template, request, jsonify
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# Security: API key server side only
API_KEY = "76SKRMFFWB6CJVGQDWPKXMURC"   # Nee key
BASE_URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/weather', methods=['GET'])
def get_weather():
    location = request.args.get('location')
    if not location:
        return jsonify({"error": "Location is required"}), 400

    try:
        # 48 hours data (yesterday to tomorrow)
        from datetime import datetime, timedelta
        now = datetime.now()
        yesterday = (now - timedelta(days=1)).strftime('%Y-%m-%d')
        tomorrow = (now + timedelta(days=1)).strftime('%Y-%m-%d')
        
        url = f"{BASE_URL}/{location}/{yesterday}/{tomorrow}?unitGroup=metric&include=current,hours,days&key={API_KEY}&contentType=json"
        
        response = requests.get(url, timeout=15)
        response.raise_for_status()
        
        data = response.json()
        return jsonify(data)

    except requests.exceptions.RequestException as e:
        return jsonify({"error": str(e)}), 500
    except Exception as e:
        return jsonify({"error": "Something went wrong"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)