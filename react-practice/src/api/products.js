export async function getProducts() {
  const response = await fetch("http://localhost:3001/products");

  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары: ${response.status}`);
  }

  return response.json();
}

export async function updateProductCategory(id, category) {
  const response = await fetch(`http://localhost:3001/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category }),
  });

  if (!response.ok) {
    throw new Error(`Не удалось обновить товар: ${response.status}`);
  }

  return response.json();
} 

export async function createProduct(data) {
  const response = await fetch("http://localhost:3001/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Не удалось добавить товар: ${response.status}`);
  }

  return response.json();
}