const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed.');
  }

  return data;
}

export function getSite() {
  return request('/site');
}

export function getCollections() {
  return request('/collections');
}

export function getProducts(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const suffix = search.toString() ? `?${search.toString()}` : '';
  return request(`/products${suffix}`);
}

export function getProduct(slug) {
  return request(`/products/${slug}`);
}

export function getArticles(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const suffix = search.toString() ? `?${search.toString()}` : '';
  return request(`/articles${suffix}`);
}

export function getArticle(slug) {
  return request(`/articles/${slug}`);
}

export function getPage(slug) {
  return request(`/pages/${slug}`);
}

export function subscribeNewsletter(payload) {
  return request('/newsletter', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function createOrder(payload) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getOrder(orderNumber) {
  return request(`/orders/${orderNumber}`);
}
