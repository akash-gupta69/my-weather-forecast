/**
 * WeatherAnimator — Canvas-based animated weather backgrounds
 * Supports: sunny, cloudy, rainy, night, thunder, snow
 */
class WeatherAnimator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.animationId = null;
    this.currentType = 'sunny';
    this.particles = [];
    this.clouds = [];
    this.stars = [];
    this.lightning = { active: false, timer: 200, opacity: 0 };
    this.sunAngle = 0;
    this.time = 0;

    // Target and current gradient RGB arrays for smooth transitions
    this.gradientDefs = {
      sunny:  [{ r:255,g:140,b:50 },  { r:255,g:200,b:80 },  { r:135,g:206,b:235 }],
      cloudy: [{ r:84,g:110,b:122 },   { r:96,g:125,b:139 },  { r:144,g:164,b:174 }],
      rainy:  [{ r:13,g:27,b:42 },     { r:27,g:40,b:56 },    { r:45,g:55,b:72 }],
      night:  [{ r:10,g:14,b:39 },     { r:15,g:23,b:42 },    { r:22,g:33,b:62 }],
      thunder:[{ r:8,g:8,b:18 },       { r:15,g:15,b:30 },    { r:13,g:27,b:42 }],
      snow:   [{ r:140,g:160,b:180 },  { r:176,g:190,b:197 }, { r:207,g:216,b:220 }]
    };

    this.currentGradient = this.gradientDefs.sunny.map(c => ({ ...c }));
    this.targetGradient = this.gradientDefs.sunny;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.width = this.canvas.width;
    this.height = this.canvas.height;
  }

  setWeather(type) {
    const validTypes = ['sunny', 'cloudy', 'rainy', 'night', 'thunder', 'snow'];
    if (!validTypes.includes(type)) type = 'sunny';
    if (this.currentType === type) return;
    this.currentType = type;
    this.targetGradient = this.gradientDefs[type];
    this.particles = [];
    this.clouds = [];
    this.stars = [];
    this.lightning = { active: false, timer: Math.random() * 200 + 100, opacity: 0 };
    this._initParticles(type);
  }

  _initParticles(type) {
    const w = this.width, h = this.height;
    switch (type) {
      case 'sunny':
        for (let i = 0; i < 35; i++) {
          this.particles.push({
            x: Math.random() * w, y: Math.random() * h,
            size: Math.random() * 3 + 1,
            speedY: -(Math.random() * 0.4 + 0.15),
            opacity: Math.random() * 0.4 + 0.1,
            drift: Math.random() * 0.4 - 0.2
          });
        }
        break;
      case 'cloudy':
        this._initClouds(6, 0.65, false);
        break;
      case 'rainy':
        this._initClouds(4, 0.45, true);
        for (let i = 0; i < Math.min(180, w / 4); i++) {
          this.particles.push({
            x: Math.random() * w * 1.4, y: Math.random() * h,
            length: Math.random() * 18 + 10,
            speed: Math.random() * 7 + 11,
            opacity: Math.random() * 0.3 + 0.15
          });
        }
        break;
      case 'night':
        for (let i = 0; i < Math.min(220, w / 4); i++) {
          this.stars.push({
            x: Math.random() * w, y: Math.random() * h * 0.75,
            size: Math.random() * 2 + 0.5,
            twinkleSpeed: Math.random() * 0.015 + 0.005,
            twinkleOffset: Math.random() * Math.PI * 2,
            brightness: Math.random() * 0.5 + 0.5
          });
        }
        break;
      case 'thunder':
        this._initClouds(5, 0.35, true);
        for (let i = 0; i < Math.min(220, w / 3); i++) {
          this.particles.push({
            x: Math.random() * w * 1.4, y: Math.random() * h,
            length: Math.random() * 22 + 14,
            speed: Math.random() * 9 + 14,
            opacity: Math.random() * 0.35 + 0.15
          });
        }
        break;
      case 'snow':
        this._initClouds(3, 0.5, false);
        for (let i = 0; i < Math.min(120, w / 6); i++) {
          this.particles.push({
            x: Math.random() * w, y: Math.random() * h,
            size: Math.random() * 4 + 1.5,
            speed: Math.random() * 0.8 + 0.3,
            drift: Math.random() * 0.8 - 0.4,
            sineOffset: Math.random() * Math.PI * 2,
            opacity: Math.random() * 0.5 + 0.3
          });
        }
        break;
    }
  }

  _initClouds(count, opacity, dark) {
    for (let i = 0; i < count; i++) {
      this.clouds.push({
        x: Math.random() * this.width * 1.5 - this.width * 0.25,
        y: Math.random() * this.height * 0.25 + 15,
        scale: Math.random() * 0.7 + 0.5,
        speed: Math.random() * 0.25 + 0.08,
        opacity: opacity * (Math.random() * 0.3 + 0.7),
        dark: dark
      });
    }
  }

  // --- Drawing helpers ---

  _lerpColor(current, target, speed) {
    current.r += (target.r - current.r) * speed;
    current.g += (target.g - current.g) * speed;
    current.b += (target.b - current.b) * speed;
  }

  _rgbStr(c) {
    return `rgb(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)})`;
  }

  _drawGradient() {
    for (let i = 0; i < 3; i++) {
      this._lerpColor(this.currentGradient[i], this.targetGradient[i], 0.015);
    }
    const grd = this.ctx.createLinearGradient(0, 0, 0, this.height);
    grd.addColorStop(0, this._rgbStr(this.currentGradient[0]));
    grd.addColorStop(0.5, this._rgbStr(this.currentGradient[1]));
    grd.addColorStop(1, this._rgbStr(this.currentGradient[2]));
    this.ctx.fillStyle = grd;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  _drawSun() {
    const ctx = this.ctx;
    const x = this.width * 0.78, y = this.height * 0.18, r = Math.min(55, this.width * 0.06);

    // Outer glow
    const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.5);
    glow.addColorStop(0, 'rgba(255,200,50,0.35)');
    glow.addColorStop(0.4, 'rgba(255,200,50,0.08)');
    glow.addColorStop(1, 'rgba(255,200,50,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, this.width, this.height);

    // Rotating rays
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.sunAngle);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(r + 8, 0);
      ctx.lineTo(r + 28, -3);
      ctx.lineTo(r + 28, 3);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,220,100,0.5)';
      ctx.fill();
    }
    ctx.restore();

    // Sun body
    const sunGrd = ctx.createRadialGradient(x - 8, y - 8, 0, x, y, r);
    sunGrd.addColorStop(0, '#FFFDE7');
    sunGrd.addColorStop(1, '#FFD54F');
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = sunGrd;
    ctx.fill();

    this.sunAngle += 0.002;
  }

  _drawMoon() {
    const ctx = this.ctx;
    const x = this.width * 0.8, y = this.height * 0.14, r = Math.min(38, this.width * 0.045);

    // Glow
    const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.5);
    glow.addColorStop(0, 'rgba(200,220,255,0.12)');
    glow.addColorStop(1, 'rgba(200,220,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, this.width, this.height);

    // Moon
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = '#E8E8F0';
    ctx.fill();

    // Crescent cutout
    ctx.beginPath();
    ctx.arc(x + r * 0.4, y - r * 0.15, r * 0.8, 0, Math.PI * 2);
    ctx.fillStyle = this._rgbStr(this.currentGradient[0]);
    ctx.fill();
  }

  _drawCloud(x, y, scale, opacity, dark) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = dark ? 'rgba(50,55,70,0.9)' : 'rgba(220,230,240,0.75)';
    const pts = [
      { dx: 0, dy: 0, r: 30 }, { dx: -28, dy: 5, r: 24 },
      { dx: 28, dy: 5, r: 22 }, { dx: -12, dy: -14, r: 26 },
      { dx: 16, dy: -10, r: 22 }, { dx: 0, dy: 12, r: 34 }
    ];
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(x + p.dx * scale, y + p.dy * scale, p.r * scale, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // --- Update/render loops per weather ---

  _updateClouds() {
    this.clouds.forEach(c => {
      c.x += c.speed;
      if (c.x > this.width + 120) c.x = -120;
      this._drawCloud(c.x, c.y, c.scale, c.opacity, c.dark);
    });
  }

  _updateSunParticles() {
    const ctx = this.ctx;
    this.particles.forEach(p => {
      p.x += p.drift;
      p.y += p.speedY;
      if (p.y < -10) { p.y = this.height + 10; p.x = Math.random() * this.width; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,200,${p.opacity})`;
      ctx.fill();
    });
  }

  _updateRain() {
    const ctx = this.ctx;
    ctx.strokeStyle = 'rgba(174,194,224,0.4)';
    ctx.lineWidth = 1.5;
    this.particles.forEach(p => {
      p.x -= 1.5;
      p.y += p.speed;
      if (p.y > this.height) {
        p.y = -20;
        p.x = Math.random() * this.width * 1.4;
      }
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + 1.5, p.y + p.length);
      ctx.globalAlpha = p.opacity;
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  _updateStars() {
    const ctx = this.ctx;
    this.stars.forEach(s => {
      const twinkle = Math.sin(this.time * s.twinkleSpeed + s.twinkleOffset) * 0.4 + 0.6;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.brightness * twinkle})`;
      ctx.fill();
    });
  }

  _updateLightning() {
    this.lightning.timer--;
    if (this.lightning.timer <= 0 && !this.lightning.active) {
      this.lightning.active = true;
      this.lightning.opacity = 0.7 + Math.random() * 0.3;
      this.lightning.timer = 4 + Math.floor(Math.random() * 4);
    }
    if (this.lightning.active) {
      this.ctx.fillStyle = `rgba(200,210,255,${this.lightning.opacity})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.lightning.timer--;
      this.lightning.opacity *= 0.6;
      if (this.lightning.timer <= 0) {
        this.lightning.active = false;
        this.lightning.timer = Math.random() * 300 + 80;
      }
    }
  }

  _updateSnow() {
    const ctx = this.ctx;
    this.particles.forEach(p => {
      p.y += p.speed;
      p.x += Math.sin(this.time * 0.01 + p.sineOffset) * 0.4 + p.drift * 0.1;
      if (p.y > this.height + 10) { p.y = -10; p.x = Math.random() * this.width; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
      ctx.fill();
    });
  }

  // --- Main loop ---
  animate() {
    this.time++;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this._drawGradient();

    switch (this.currentType) {
      case 'sunny':
        this._drawSun();
        this._updateSunParticles();
        break;
      case 'cloudy':
        this._updateClouds();
        break;
      case 'rainy':
        this._updateClouds();
        this._updateRain();
        break;
      case 'night':
        this._drawMoon();
        this._updateStars();
        break;
      case 'thunder':
        this._updateClouds();
        this._updateRain();
        this._updateLightning();
        break;
      case 'snow':
        this._updateClouds();
        this._updateSnow();
        break;
    }
    this.animationId = requestAnimationFrame(() => this.animate());
  }
}
