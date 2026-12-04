import {
  normalizeMediaFields
} from "./mediaUrl.js";
function normalizeApiUrl(url, baseURL, origin) {
  if (typeof url !== 'string' || !url.trim() || /[\\\r\n]/.test(url)) {
    throw new Error('Invalid API URL');
  }
  const base = new URL(baseURL || '/api-backend/', origin);
  const prefix = base.pathname.replace(/\/$/, '');
  let target;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)) {
    target = new URL(url, base);
    if (!['http:', 'https:'].includes(target.protocol) || target.host !== base.host || target.username || target.password) {
      throw new Error('API URL is outside the configured backend');
    }
  } else {
    target = new URL(url.replace(/^\/+/, ''), base.origin + '/');
  }
  let pathname = target.pathname;
  if (prefix && (pathname === prefix || pathname.startsWith(prefix + '/'))) {
    pathname = pathname.slice(prefix.length);
  }
  return pathname.replace(/^\/+/, '') + target.search + target.hash;
}
function invalidResponse(response) {
  const message = 'پاسخ سرویس معتبر نیست. دوباره تلاش کنید.';
  const error = new Error(message);
  error.code = 'ERR_INVALID_API_RESPONSE';
  error.response = {
    status: response.status,
    data: {
      errors: message,
      msg: message
    }
  };
  return error;
}
function validateApiResponse(response) {
  if (response.status === 204) return response;
  if (response.data === null || typeof response.data !== 'object' || /text\/html/i.test((response.headers || {})['content-type'] || '')) {
    throw invalidResponse(response);
  }
  return response;
}
function paginatedResults(response) {
  if (!response.data || !Array.isArray(response.data.results)) {
    throw invalidResponse(response);
  }
  return response.data.results;
}
function installApiTransport(axios, baseURL, origin) {
  axios.defaults.baseURL = (baseURL || '/api-backend/').replace(/\/*$/, '/');
  axios.interceptors.request.use(config => {
    config.url = normalizeApiUrl(config.url, config.baseURL || axios.defaults.baseURL, origin);
    return config;
  });
  axios.interceptors.response.use(response => {
    validateApiResponse(response);
    normalizeMediaFields(response.data, (response.config || {}).baseURL || axios.defaults.baseURL, origin);
    return response;
  });
}
export default {
  normalizeApiUrl,
  validateApiResponse,
  paginatedResults,
  installApiTransport
};
export {normalizeApiUrl,validateApiResponse,paginatedResults,installApiTransport};
