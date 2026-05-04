/**
 * Professional SVG Weather Icons
 * Clean, flat design inspired by 1Weather app
 */
function getWeatherSVG(condition, size = 64, isNight = false) {
  const cond = condition.toLowerCase();
  const s = size;

  if (cond.includes('thunder') || cond.includes('storm')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="38" cy="38" r="22" fill="#546E7A"/>
      <circle cx="55" cy="35" r="18" fill="#546E7A"/>
      <circle cx="30" cy="42" r="16" fill="#607D8B"/>
      <circle cx="60" cy="42" r="14" fill="#607D8B"/>
      <ellipse cx="46" cy="48" rx="28" ry="10" fill="#607D8B"/>
      <polygon points="48,50 38,70 46,70 40,88 58,62 50,62 56,50" fill="#FFD54F"/>
      <line x1="30" y1="68" x2="28" y2="82" stroke="#90CAF9" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <line x1="62" y1="65" x2="60" y2="79" stroke="#90CAF9" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    </svg>`;
  }

  if (cond.includes('snow') || cond.includes('ice') || cond.includes('sleet')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="38" cy="36" r="20" fill="#B0BEC5"/>
      <circle cx="55" cy="33" r="16" fill="#B0BEC5"/>
      <circle cx="28" cy="40" r="14" fill="#CFD8DC"/>
      <circle cx="58" cy="40" r="12" fill="#CFD8DC"/>
      <ellipse cx="44" cy="46" rx="26" ry="9" fill="#CFD8DC"/>
      <circle cx="30" cy="65" r="3" fill="#E3F2FD" opacity="0.9"/>
      <circle cx="45" cy="72" r="3.5" fill="#E3F2FD" opacity="0.9"/>
      <circle cx="60" cy="63" r="3" fill="#E3F2FD" opacity="0.9"/>
      <circle cx="38" cy="80" r="2.5" fill="#BBDEFB" opacity="0.7"/>
      <circle cx="55" cy="78" r="2.5" fill="#BBDEFB" opacity="0.7"/>
    </svg>`;
  }

  if (cond.includes('drizzle') || cond.includes('light rain')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="38" cy="34" r="20" fill="#78909C"/>
      <circle cx="55" cy="31" r="16" fill="#78909C"/>
      <circle cx="28" cy="38" r="14" fill="#90A4AE"/>
      <circle cx="58" cy="38" r="12" fill="#90A4AE"/>
      <ellipse cx="44" cy="44" rx="26" ry="9" fill="#90A4AE"/>
      <line x1="32" y1="58" x2="30" y2="70" stroke="#64B5F6" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <line x1="50" y1="56" x2="48" y2="68" stroke="#64B5F6" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    </svg>`;
  }

  if (cond.includes('rain') || cond.includes('shower')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="38" cy="32" r="20" fill="#607D8B"/>
      <circle cx="55" cy="29" r="16" fill="#607D8B"/>
      <circle cx="28" cy="36" r="14" fill="#78909C"/>
      <circle cx="58" cy="36" r="12" fill="#78909C"/>
      <ellipse cx="44" cy="42" rx="26" ry="9" fill="#78909C"/>
      <line x1="28" y1="56" x2="25" y2="72" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <line x1="40" y1="54" x2="37" y2="70" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <line x1="52" y1="56" x2="49" y2="72" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      <line x1="64" y1="53" x2="61" y2="67" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
    </svg>`;
  }

  if (cond.includes('fog') || cond.includes('mist') || cond.includes('haze')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <line x1="20" y1="35" x2="80" y2="35" stroke="#B0BEC5" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <line x1="25" y1="48" x2="75" y2="48" stroke="#90A4AE" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
      <line x1="18" y1="61" x2="82" y2="61" stroke="#B0BEC5" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
      <line x1="28" y1="74" x2="72" y2="74" stroke="#90A4AE" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
    </svg>`;
  }

  if (cond.includes('overcast')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="35" cy="45" r="22" fill="#78909C"/>
      <circle cx="55" cy="42" r="18" fill="#78909C"/>
      <circle cx="25" cy="50" r="16" fill="#90A4AE"/>
      <circle cx="62" cy="49" r="15" fill="#90A4AE"/>
      <ellipse cx="45" cy="55" rx="30" ry="11" fill="#90A4AE"/>
      <circle cx="50" cy="28" r="14" fill="#607D8B" opacity="0.6"/>
      <circle cx="65" cy="30" r="10" fill="#607D8B" opacity="0.5"/>
    </svg>`;
  }

  if (cond.includes('cloud') || cond.includes('partly')) {
    if (isNight) {
      // Moon behind cloud
      return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
        <circle cx="62" cy="30" r="16" fill="#E8E8F0"/>
        <circle cx="68" cy="26" r="12" fill="#16213E"/>
        <circle cx="38" cy="48" r="20" fill="#78909C"/>
        <circle cx="55" cy="45" r="16" fill="#78909C"/>
        <circle cx="28" cy="52" r="14" fill="#90A4AE"/>
        <circle cx="60" cy="52" r="13" fill="#90A4AE"/>
        <ellipse cx="45" cy="58" rx="27" ry="9" fill="#90A4AE"/>
      </svg>`;
    }
    // Sun behind cloud
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="65" cy="30" r="16" fill="#FFD54F"/>
      <line x1="65" y1="8" x2="65" y2="16" stroke="#FFD54F" stroke-width="3" stroke-linecap="round"/>
      <line x1="65" y1="44" x2="65" y2="52" stroke="#FFD54F" stroke-width="3" stroke-linecap="round" opacity="0.3"/>
      <line x1="43" y1="30" x2="51" y2="30" stroke="#FFD54F" stroke-width="3" stroke-linecap="round" opacity="0.3"/>
      <line x1="79" y1="30" x2="87" y2="30" stroke="#FFD54F" stroke-width="3" stroke-linecap="round"/>
      <line x1="50" y1="15" x2="55" y2="20" stroke="#FFD54F" stroke-width="3" stroke-linecap="round"/>
      <line x1="80" y1="15" x2="75" y2="20" stroke="#FFD54F" stroke-width="3" stroke-linecap="round"/>
      <line x1="80" y1="45" x2="75" y2="40" stroke="#FFD54F" stroke-width="3" stroke-linecap="round" opacity="0.3"/>
      <circle cx="36" cy="50" r="20" fill="#78909C"/>
      <circle cx="53" cy="47" r="16" fill="#78909C"/>
      <circle cx="26" cy="54" r="14" fill="#90A4AE"/>
      <circle cx="58" cy="54" r="13" fill="#90A4AE"/>
      <ellipse cx="43" cy="60" rx="27" ry="9" fill="#90A4AE"/>
    </svg>`;
  }

  if (cond.includes('wind')) {
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <path d="M15 40 Q40 38 55 35 Q70 32 75 25 Q78 20 72 18 Q66 17 65 22" stroke="#B0BEC5" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M10 55 Q35 53 60 50 Q80 47 85 40 Q88 35 82 33 Q76 32 75 37" stroke="#90A4AE" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M20 70 Q45 68 60 65 Q72 62 70 72 Q68 78 62 75" stroke="#B0BEC5" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`;
  }

  // Clear / Sunny
  if (cond.includes('clear') || cond.includes('sunny')) {
    if (isNight) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="24" fill="#E8E8F0"/>
        <circle cx="58" cy="44" r="19" fill="#16213E"/>
        <circle cx="42" cy="55" r="3" fill="#CFD8DC" opacity="0.3"/>
        <circle cx="48" cy="62" r="2" fill="#CFD8DC" opacity="0.2"/>
      </svg>`;
    }
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="20" fill="#FFD54F"/>
      <circle cx="46" cy="46" r="17" fill="#FFE082"/>
      <line x1="50" y1="12" x2="50" y2="22" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="50" y1="78" x2="50" y2="88" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="12" y1="50" x2="22" y2="50" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="78" y1="50" x2="88" y2="50" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="22" y1="22" x2="30" y2="30" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="70" y1="22" x2="78" y2="14" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="22" y1="78" x2="30" y2="70" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="78" y2="78" stroke="#FFD54F" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`;
  }

  // Default: partly cloudy day
  return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none">
    <circle cx="60" cy="32" r="14" fill="#FFD54F"/>
    <circle cx="36" cy="50" r="18" fill="#90A4AE"/>
    <circle cx="52" cy="47" r="15" fill="#90A4AE"/>
    <circle cx="26" cy="54" r="13" fill="#B0BEC5"/>
    <circle cx="56" cy="54" r="12" fill="#B0BEC5"/>
    <ellipse cx="42" cy="59" rx="25" ry="8" fill="#B0BEC5"/>
  </svg>`;
}

/**
 * Get a small SVG icon for hourly forecast cards
 */
function getWeatherSVGSmall(condition, isNight = false) {
  return getWeatherSVG(condition, 40, isNight);
}
