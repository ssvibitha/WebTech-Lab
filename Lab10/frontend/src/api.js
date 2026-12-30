const API_URL = "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export function getPosts() {
  return request("/posts");
}

export function getPost(id) {
  return request(`/posts/${id}`);
}

export function createPost(post) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify(post)
  });
}

export function updatePost(id, post) {
  return request(`/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify(post)
  });
}

export function deletePost(id) {
  return request(`/posts/${id}`, {
    method: "DELETE"
  });
}
