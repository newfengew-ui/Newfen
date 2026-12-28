const cbrCache = { ts: 0, text: '' };

async function fetchCbrRates() {
  const now = Date.now();
  if (cbrCache.text && now - cbrCache.ts < 30 * 60 * 1000) return cbrCache.text;
  try {
    const r = await fetch('https://www.cbr-xml-daily.ru/daily_json.js', { signal: AbortSignal.timeout(3500) });
    if (!r.ok) return '';
    const d = await r.json();
    const v = d && d.Valute ? d.Valute : {};
    const pick = ['USD', 'EUR', 'CNY', 'GBP', 'KZT', 'BYN', 'TRY'];
    const lines = [];
    for (const code of pick) {
      if (v[code]) {
        const val = Number(v[code].Value);
        const nom = Number(v[code].Nominal) || 1;
        const unit = nom === 1 ? `1 ${code}` : `${nom} ${code}`;
        lines.push(`${unit} = ${val.toFixed(2)} ₽ (${v[code].Name})`);
      }
    }
    if (!lines.length) return '';
    const dt = d.Date ? String(d.Date).slice(0, 10) : '';
    const out = `Официальные курсы ЦБ РФ (${dt}):\n` + lines.join('\n');
    cbrCache.ts = now;
    cbrCache.text = out;
    return out;
  } catch {
    return '';
  }
}

async function fetchOpenMeteoWeather(query) {
  try {
    // Extract city name after weather keywords
    const m = query.match(/(?:погод[ауеы]?|температур[ауеы]?|прогноз|градус\w*)\s+(?:в|во|на|для)?\s*([а-яА-ЯёЁa-zA-Z-]{2,32}(?:\s+[а-яА-ЯёЁa-zA-Z-]{2,24})?)/i);
    let city = m ? m[1].trim() : '';
    city = city.replace(/^(сегодня|завтра|сейчас|на\s+неделю|в\s+городе)\s+/i, '').trim();
    if (!city || city.length < 2) return '';
    // Normalize common Russian prepositional endings lightly for geocoding
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ru&format=json`;
    let geoRes = await fetch(geoUrl, { signal: AbortSignal.timeout(3000) });
    let geo = geoRes.ok ? await geoRes.json() : null;
    if ((!geo || !geo.results || !geo.results.length) && /[еиу]$/i.test(city) && city.length > 4) {
      const stem = city.slice(0, -1);
      geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(stem)}&count=1&language=ru&format=json`, { signal: AbortSignal.timeout(3000) });
      geo = geoRes.ok ? await geoRes.json() : null;
    }
    if (!geo || !geo.results || !geo.results.length) return '';
    const loc = geo.results[0];
    const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=2`;
    const wRes = await fetch(wUrl, { signal: AbortSignal.timeout(3500) });
    if (!wRes.ok) return '';
    const w = await wRes.json();
    const cur = w.current || {};
    const daily = w.daily || {};
    const parts = [
      `Актуальная погода (${loc.name}${loc.country ? ', ' + loc.country : ''}):`,
      `Сейчас: ${cur.temperature_2m ?? '?'}°C (ощущается как ${cur.apparent_temperature ?? '?'}°C), влажность ${cur.relative_humidity_2m ?? '?'}%, ветер ${cur.wind_speed_10m ?? '?'} км/ч, осадки ${cur.precipitation ?? 0} мм.`
    ];
    if (Array.isArray(daily.temperature_2m_max) && daily.temperature_2m_max.length) {
      parts.push(`Сегодня: от ${daily.temperature_2m_min[0]}°C до ${daily.temperature_2m_max[0]}°C (осадки ${daily.precipitation_sum?.[0] ?? 0} мм).`);
      if (daily.temperature_2m_max.length > 1) {
        parts.push(`Завтра: от ${daily.temperature_2m_min[1]}°C до ${daily.temperature_2m_max[1]}°C.`);
      }
    }
    return parts.join('\n');
  } catch {
    return '';
  }
}

async function fetchWikipediaSummary(query) {
  try {
    const clean = query
      .replace(/^(кто\s+такой|кто\s+такая|кто\s+такие|что\s+такое|расскажи\s+о|расскажи\s+про|википедия|вики)\s+/i, '')
      .replace(/[?!.]+$/g, '')
      .trim()
      .slice(0, 120);
    if (clean.length < 2) return '';
    const lang = /[а-яА-ЯёЁ]/.test(clean) ? 'ru' : 'en';
    const srUrl = `https://${lang}.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(clean)}&limit=1&format=json`;
    const sr = await fetch(srUrl, { headers: { 'User-Agent': 'FoxAI/15.0' }, signal: AbortSignal.timeout(3000) });
    if (!sr.ok) return '';
    const arr = await sr.json();
    const title = Array.isArray(arr) && Array.isArray(arr[1]) ? arr[1][0] : '';
    if (!title) return '';
    const sumUrl = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    const sumRes = await fetch(sumUrl, { headers: { 'User-Agent': 'FoxAI/15.0' }, signal: AbortSignal.timeout(3000) });
    if (!sumRes.ok) return '';
    const data = await sumRes.json();
    if (!data || !data.extract) return '';
    return `Справка Wikipedia (${data.title}):\n${String(data.extract).slice(0, 1400)}`;
  } catch {
    return '';
  }
}

async function fetchArxivPapers(query) {
  try {
    const clean = query.replace(/(?:arxiv|арксив|научн\w*\s+стат\w*|исследован\w*)/gi, '').trim().slice(0, 120) || query.slice(0, 100);
    const url = `https://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(clean)}&start=0&max_results=3&sortBy=submittedDate&sortOrder=descending`;
    const r = await fetch(url, { signal: AbortSignal.timeout(3500) });
    if (!r.ok) return '';
    const xml = await r.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/gi)].slice(0, 3);
    if (!entries.length) return '';
    const lines = entries.map(e => {
      const t = (e[1].match(/<title>([\s\S]*?)<\/title>/i) || ['', ''])[1].replace(/\s+/g, ' ').trim();
      const p = (e[1].match(/<published>([\s\S]*?)<\/published>/i) || ['', ''])[1].slice(0, 10);
      const s = (e[1].match(/<summary>([\s\S]*?)<\/summary>/i) || ['', ''])[1].replace(/\s+/g, ' ').trim().slice(0, 260);
      return `• [${p}] ${t} — ${s}…`;
    });
    return 'Свежие научные публикации (ArXiv):\n' + lines.join('\n');
  } catch {
    return '';
  }
}

async function fetchLiveReferenceContext(userText) {
  const q = String(userText || '').trim();
  if (q.length < 4 || q.length > 600) return '';
  const tasks = [];
  if (/(?:^|[\s,.;:!?])(курс\w*|доллар\w*|евро|юан\w*|валют\w*|usd|eur|cny|цб\s*рф)(?:$|[\s,.;:!?])/i.test(q)) {
    tasks.push(fetchCbrRates());
  }
  if (/(?:^|[\s,.;:!?])(погод\w*|температур\w*|градус\w*|прогноз\s+погод\w*)(?:$|[\s,.;:!?])/i.test(q)) {
    tasks.push(fetchOpenMeteoWeather(q));
  }
  if (/(?:^|[\s,.;:!?])(arxiv|арксив|научн\w*\s+стат\w*|свеж\w*\s+исследован\w*)(?:$|[\s,.;:!?])/i.test(q)) {
    tasks.push(fetchArxivPapers(q));
  }
  if (!tasks.length && /^(кто\s+такой|кто\s+такая|кто\s+такие|что\s+такое|википедия|вики)\s+/i.test(q)) {
    tasks.push(fetchWikipediaSummary(q));
  }
  if (!tasks.length) return '';
  const results = (await Promise.all(tasks)).filter(Boolean);
  if (!results.length) return '';
  return 'АКТУАЛЬНЫЕ ДАННЫЕ ИЗ ОТКРЫТЫХ ИСТОЧНИКОВ (используй эти точные цифры и факты в ответе):\n' + results.join('\n\n');
}

module.exports = { fetchLiveReferenceContext, fetchCbrRates, fetchOpenMeteoWeather, fetchWikipediaSummary, fetchArxivPapers };
