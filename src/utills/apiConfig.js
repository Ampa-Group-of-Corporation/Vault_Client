export function getApiBaseUrl() {

  const savedUrl = localStorage.getItem("api_base_url");
  if (savedUrl) {
    return savedUrl;
  }
  return "http://192.168.1.40:8090";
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
