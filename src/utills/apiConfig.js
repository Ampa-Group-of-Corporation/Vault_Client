export function getApiBaseUrl() {
  if (process.env.REACT_APP_API_BASE_URL) {
    return process.env.REACT_APP_API_BASE_URL;
  }

  const savedUrl = localStorage.getItem("api_base_url");
  if (savedUrl) {
    return savedUrl;
  }

  const host = window.location.hostname;
  if (host && host !== "localhost" && host !== "127.0.0.1") {
    return `http://${host}:8085`;
  }

  return "http://192.168.1.48:8085";
}

/**
 * Set a custom API Base URL and save it to localStorage
 * @param {string} url - The API base URL
 */
export function setApiBaseUrl(url) {
  if (url) {
    localStorage.setItem("api_base_url", url);
    console.log("API Base URL updated:", url);
  }
}

export function clearApiBaseUrl() {
  localStorage.removeItem("api_base_url");
  console.log("API Base URL cleared from storage");
}

export default {
  getApiBaseUrl,
  setApiBaseUrl,
  clearApiBaseUrl,
};
