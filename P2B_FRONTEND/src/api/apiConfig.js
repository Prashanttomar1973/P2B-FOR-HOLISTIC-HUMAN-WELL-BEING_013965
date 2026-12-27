/**
 * P2B Central API Configuration
 * 
 * Sabhi API calls is file se BASE_URL lete hain.
 * .env file mein VITE_API_BASE_URL set karo:
 *   - Local:      http://localhost:8080
 *   - Production: https://your-railway-app.up.railway.app
 */
const defaultBaseUrl = import.meta.env.PROD
  ? 'https://p2b-for-holistic-human-well-being-013965.onrender.com'
  : 'http://localhost:8080';

let rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || defaultBaseUrl).trim();

// Auto-migrate stale Railway URL (expired trial) to live Render backend in production
if (import.meta.env.PROD && rawBaseUrl.includes('railway.app')) {
  rawBaseUrl = 'https://p2b-for-holistic-human-well-being-013965.onrender.com';
}

// Protocol auto-fix: agar URL ke aage https:// ya http:// nahi laga ho toh add karein
if (rawBaseUrl && !rawBaseUrl.startsWith('http://') && !rawBaseUrl.startsWith('https://')) {
  if (rawBaseUrl.startsWith('localhost')) {
    rawBaseUrl = `http://${rawBaseUrl}`;
  } else {
    rawBaseUrl = `https://${rawBaseUrl}`;
  }
}

export const BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export const API_ENDPOINTS = {
  // Auth
  LOGIN:          `${BASE_URL}/api/auth/login`,
  SIGNUP:         `${BASE_URL}/api/auth/signup`,
  GOOGLE_AUTH:    `${BASE_URL}/api/auth/google`,
  CHANGE_PASSWORD:`${BASE_URL}/api/auth/change-password`,
  DELETE_ACCOUNT: `${BASE_URL}/api/auth/delete`,

  // Report Generation
  GENERATE_REPORT:`${BASE_URL}/api/generate/report`,

  // Chat
  CHAT:           `${BASE_URL}/api/chat`,

  // User Reports / Stats
  USER_STATS:     `${BASE_URL}/api/p2b-report/user-stats`,
  REPORT_DETAILS: (id) => `${BASE_URL}/api/p2b-report/details/${id}`,
  DELETE_REPORT:  (id) => `${BASE_URL}/api/p2b-report/${id}`,

  // Tutorials
  TUTORIALS:      `${BASE_URL}/api/tutorials`,

  // Tracking
  TRACK_PAGE:   `${BASE_URL}/api/track/page-visit`,
  TRACK_EVENT:  `${BASE_URL}/api/track/event`,

  // Admin
  ADMIN_DASHBOARD: `${BASE_URL}/api/admin/dashboard`,
  ADMIN_USER_ACTIVITY: (email) => `${BASE_URL}/api/admin/user/${email}/activity`,
};
