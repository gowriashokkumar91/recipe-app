// lib/api.js
// All API calls to your Express backend — uses native fetch only

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ─── helper ──────────────────────────────────────────────────────────────────
async function request(path, options = {}) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (body) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(body) }),

  login: (body) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(body) }),

  getMe: () => request("/auth/me"),
};

// ─── Recipes ──────────────────────────────────────────────────────────────────
export const recipeAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/recipes${query ? `?${query}` : ""}`);
  },

  getById: (id) => request(`/recipes/${id}`),

  create: (body) =>
    request("/recipes", { method: "POST", body: JSON.stringify(body) }),

  update: (id, body) =>
    request(`/recipes/${id}`, { method: "PUT", body: JSON.stringify(body) }),

  delete: (id) => request(`/recipes/${id}`, { method: "DELETE" }),

  like: (id) => request(`/recipes/${id}/like`, { method: "PUT" }),

  unlike: (id) => request(`/recipes/${id}/like`, { method: "PUT" }),

  search: (q) => request(`/recipes/search?q=${encodeURIComponent(q)}`),
};

// ─── Comments ─────────────────────────────────────────────────────────────────
export const commentAPI = {
  getByRecipe: (recipeId) => request(`/comments?recipeId=${recipeId}`),

  add: (recipeId, body) =>
    request(`/comments`, {
      method: "POST",
      body: JSON.stringify({ ...body, recipeId }),
    }),

  delete: (recipeId, commentId) =>
    request(`/comments/${commentId}`, {
      method: "DELETE",
    }),
};