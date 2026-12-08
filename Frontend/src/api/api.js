
const API_BASE_URL = "http://127.0.0.1:8000/api";

// Convert Django image path into a usable URL
function getImageUrl(image) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `http://127.0.0.1:8000${image.startsWith("/") ? "" : "/"}${image}`;
}

// GET PRODUCTS
export async function getProducts() {
  const response = await fetch(`${API_BASE_URL}/products/`);

  if (!response.ok) {
    throw new Error(`Products API Error: ${response.status}`);
  }

  const data = await response.json();

  return data.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category_name || "",
    price: Number(item.price),
    originalPrice: item.original_price
      ? Number(item.original_price)
      : null,
    image: getImageUrl(item.image),
    description: item.description || "",
    featured: Boolean(item.is_featured),
    available: Number(item.stock) > 0,
    stock: Number(item.stock),
  }));
}

// GET CATEGORIES
export async function getCategories() {
  const response = await fetch(`${API_BASE_URL}/categories/`);

  if (!response.ok) {
    throw new Error(`Categories API Error: ${response.status}`);
  }

  const data = await response.json();

  return data.map((item) => item.name);
}

// REGISTER USER
export async function registerUser(userData) {
  const response = await fetch(`${API_BASE_URL}/auth/register/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Registration failed.");
  }

  // Save authentication token
  localStorage.setItem("cw-token", data.token);

  return data;
}


// LOGIN USER
export async function loginUser(loginData) {
  const response = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(loginData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Login failed.");
  }

  // Save authentication token
  localStorage.setItem("cw-token", data.token);

  return data;
}


// LOGOUT USER
export function logoutUser() {
  localStorage.removeItem("cw-token");
  localStorage.removeItem("cw-user");
}
