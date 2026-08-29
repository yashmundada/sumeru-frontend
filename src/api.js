// In dev, Vite proxies "/api" straight to the Spring Boot server (see vite.config.js),
// so relative paths work both in dev and once the frontend is built and served by Spring Boot.
const API_BASE = '/api';

export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error('Could not load products');
  return res.json();
}

export async function submitEnquiry(payload) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.message || data?.error || 'Something went wrong. Please try again.';
    throw new Error(message);
  }
  return data;
}
