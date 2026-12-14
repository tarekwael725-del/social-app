// Keys kept identical to earlier releases so existing sessions stay valid.
const TOKEN_KEY = "usertoken";
const USER_ID_KEY = "userid";

export const SESSION_EXPIRED_EVENT = "auth:session-expired";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUserId() {
  return localStorage.getItem(USER_ID_KEY);
}

export function saveSession({ token, userId }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_ID_KEY, userId);
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_ID_KEY);
}
