export function getApiBaseUrl() {
  // if (process.env.REACT_APP_API_URL) {
  //   return process.env.REACT_APP_API_URL;
  // }

  const savedUrl = localStorage.getItem("api_base_url");
  if (savedUrl) {
    return savedUrl;
  }

  return "http://192.168.1.18:8090";
  // return "https://livetest.mayavaramchits.co.in/api";
  // return "https://mayavaramchits.co.in/api"; 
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
