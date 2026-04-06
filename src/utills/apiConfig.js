export function getApiBaseUrl() {
  if (process.env.REACT_APP_API_BASE_URL) {
    return process.env.REACT_APP_API_BASE_URL;
  }

  const savedUrl = localStorage.getItem("api_base_url");
  if (savedUrl) {
    return savedUrl;
  }

  return "http://192.168.0.105:8085";
  // return "https://023b-45-251-32-76.ngrok-free.app";
}

/**
 * Set a custom API Base URL and save it to localStorage
 * @param {string} url - The API base URL
 */
export function setApiBaseUrl(url) {
  if (url) {
    localStorage.setItem("api_base_url", url);
  }
}

export function clearApiBaseUrl() {
  localStorage.removeItem("api_base_url");
}

export default {
  getApiBaseUrl,
  setApiBaseUrl,
  clearApiBaseUrl,
};
