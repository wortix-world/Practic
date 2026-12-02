const API_BASE_URL = "http://localhost:3001";

export async function apiRequest(
  path,
  { method = "GET", data, errorMessage = "Ошибка запроса" } = {}
) {
  const options = { method };

  if (data !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`${errorMessage}: ${response.status}`);
  }

  const responseText = await response.text();
  return responseText ? JSON.parse(responseText) : null;
}