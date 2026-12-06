window.__DSR_ENV_CONFIG__ = null;

window.loadDsrEnvConfig = async function () {
  if (window.__DSR_ENV_CONFIG__ && window.__DSR_ENV_CONFIG__.apiKey && window.__DSR_ENV_CONFIG__.databaseURL) {
    return window.__DSR_ENV_CONFIG__;
  }

  // 1. Try Vercel /api/config serverless endpoint (reads .env on server)
  try {
    const res = await fetch('/api/config', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.apiKey && data.databaseURL) {
        window.__DSR_ENV_CONFIG__ = data;
        try { localStorage.setItem('dsr_csc_firebase_config_v1', JSON.stringify(data)); } catch (e) {}
        return data;
      }
    }
  } catch (e) {}

  // 2. Fallback: Parse local .env file directly when hosted locally / static server
  try {
    const envRes = await fetch('.env', { cache: 'no-store' });
    if (envRes.ok) {
      const txt = await envRes.text();
      const map = {};
      txt.split(/\r?\n/).forEach(line => {
        const cleanLine = line.trim();
        if (!cleanLine || cleanLine.startsWith('#')) return;
        const m = cleanLine.match(/^([A-Z0-9_]+)\s*=\s*(.*)$/);
        if (m) map[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
      });
      if (map.FIREBASE_API_KEY && map.FIREBASE_DATABASE_URL) {
        const cfg = {
          apiKey: map.FIREBASE_API_KEY,
          authDomain: map.FIREBASE_AUTH_DOMAIN || '',
          databaseURL: map.FIREBASE_DATABASE_URL,
          projectId: map.FIREBASE_PROJECT_ID || '',
          storageBucket: map.FIREBASE_STORAGE_BUCKET || '',
          messagingSenderId: map.FIREBASE_MESSAGING_SENDER_ID || '',
          appId: map.FIREBASE_APP_ID || '',
          measurementId: map.FIREBASE_MEASUREMENT_ID || ''
        };
        window.__DSR_ENV_CONFIG__ = cfg;
        try { localStorage.setItem('dsr_csc_firebase_config_v1', JSON.stringify(cfg)); } catch (e) {}
        return cfg;
      }
    }
  } catch (e) {}

  return null;
};
