const API_BASE = 'https://sumeru-backend.onrender.com/api';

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
    const message =
        data?.message ||
        data?.error ||
        'Something went wrong. Please try again.';
    throw new Error(message);
  }

  return data;
}