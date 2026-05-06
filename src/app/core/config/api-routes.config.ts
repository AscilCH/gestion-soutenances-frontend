// Base URL for whenever the backend actually exists
const BASE_URL = 'http://localhost:8088/api';

export const API_ROUTES = {
  DASHBOARD_SUMMARY: `${BASE_URL}/dashboard/summary`,

  // Core Modules
  SOUTENANCES: `${BASE_URL}/soutenances`,
  JURYS: `${BASE_URL}/jurys`,
  SALLES: `${BASE_URL}/salles`,

  // Extras
  ETUDIANTS: `${BASE_URL}/etudiants`,
  NOTES: `${BASE_URL}/notes`,
  ENSEIGNANTS: `${BASE_URL}/enseignants`
};
