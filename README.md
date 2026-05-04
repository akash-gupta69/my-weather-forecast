# ☁️ SkyView — Live Weather Forecast

A beautiful, real-time weather application with animated backgrounds, hourly forecasts, and detailed weather metrics. Built with **Flask** and **vanilla JavaScript**.

![Python](https://img.shields.io/badge/Python-3.9+-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-2.x-000000?logo=flask&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Real-Time Weather Data** — Current temperature, conditions, and "feels like" temperature for any city worldwide.
- **48-Hour Forecast** — Scrollable hourly cards for the next 24 hours and previous 24 hours.
- **Animated Canvas Backgrounds** — Dynamic weather animations (sunny, rainy, snow, thunder, cloudy, night) that react to current conditions.
- **Detailed Metrics** — Wind speed & direction, rain chance, humidity, UV index, dew point, and visibility.
- **Geolocation Support** — Automatically detects your location on load, or use the "My Location" button.
- **Responsive Design** — Works beautifully on desktop, tablet, and mobile screens.
- **Server-Side API Key** — The API key is kept on the Flask backend, never exposed to the client.

---

## 🛠️ Tech Stack

| Layer      | Technology                                                    |
| ---------- | ------------------------------------------------------------- |
| Backend    | Python · Flask                                                |
| Frontend   | HTML5 · CSS3 · Vanilla JavaScript                             |
| API        | [Visual Crossing Weather API](https://www.visualcrossing.com) |
| Typography | Google Fonts (Inter)                                          |
| Deployment | Gunicorn (production-ready)                                   |

---

## 📁 Project Structure

```
my-weather-app/
├── app.py                  # Flask server & API proxy
├── requirement.txt         # Python dependencies
├── README.md
├── templates/
│   └── index.html          # Main HTML template (Jinja2)
├── static/
│   ├── css/
│   │   └── style.css       # All styles & responsive design
│   └── js/
│       ├── script.js       # Core app logic & weather fetching
│       ├── animations.js   # Canvas weather animations
│       └── icons.js        # SVG weather icon generator
└── references/             # Reference materials
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.9+** installed
- **pip** (Python package manager)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/my-weather-app.git
   cd my-weather-app
   ```

2. **Create a virtual environment** (recommended)

   ```bash
   python -m venv venv

   # Windows
   venv\Scripts\activate

   # macOS / Linux
   source venv/bin/activate
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirement.txt
   ```

4. **Run the app**

   ```bash
   python app.py
   ```

5. **Open in browser**

   Navigate to [http://localhost:5000](http://localhost:5000)

---

## ⚙️ Configuration

### API Key

The app uses the [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api). The API key is configured in `app.py`:

```python
API_KEY = "your-api-key-here"
```

> **Tip:** For production, use an environment variable instead:
>
> ```python
> API_KEY = os.getenv("WEATHER_API_KEY")
> ```

---

## 🔌 API Endpoint

### `GET /api/weather`

Proxies weather data from Visual Crossing, keeping the API key server-side.

| Parameter  | Type   | Required | Description              |
| ---------- | ------ | -------- | ------------------------ |
| `location` | string | ✅       | City name or lat,lng pair |

**Example:**

```
GET /api/weather?location=Hyderabad
GET /api/weather?location=17.385,78.486
```

**Success Response (200):**

Returns the full Visual Crossing JSON payload including `currentConditions`, `days[]`, and hourly data.

**Error Responses:**

| Code | Body                              |
| ---- | --------------------------------- |
| 400  | `{"error": "Location is required"}` |
| 500  | `{"error": "..."}` |

---

## 🚢 Deployment

The app includes **gunicorn** for production deployment:

```bash
gunicorn app:app --bind 0.0.0.0:8000
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Made with ❤️ by <strong>Akash</strong>
</p>
