// APP VIAJE ESPAÑA 2027 — configuración de la página.
// Todo lo que puede cambiar durante el viaje vive en la PLANILLA, no acá.
window.CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbyhemMgnFdgNN7jByDCjxnEsW8HFcdNSaZ8vZ0_fkTszkCP_lkAwAsMybaxW0klGKR7/exec",              // URL /exec del Apps Script de España (ver INSTALAR.md)
  TOKEN: "e5p4n42027c0st4",          // = TOKEN_APP del Apps Script y Config!token
  APP_VERSION: 2,
  SALIDA: "2027-05-05T19:50:00-03:00", // respaldo si la planilla no tiene Config!salida
  ELECCION_MS: 3000,
  VOTACION_MS: 5000,
  REFRESH_MS: 30000,
  CACHE_KEY: "espana-cache",
  CACHE_MAX_HORAS: 12
};
