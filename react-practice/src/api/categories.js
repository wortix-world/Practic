const URL = "http://localhost:3001/categories"

async function request(url, options) {
    const response = await fetch(url, options); 
    if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status}`);
    }
    return response.json();
}

export const getCategories = () => request(URL);

export const createCategory =(data) => 
    request(URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data),
    });

    export const updateCategory = (id, data) =>
  request(`${URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  export const deleteCategory=(id) =>
    request(`${URL}/${id}`, {method: "DELETE"});