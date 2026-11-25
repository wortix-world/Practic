const API_URL = "http://localhost:3001/orders";

export async function getOrders() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Не удалось загрузить заказы: ${response.status}`); 
    }

    return response.json();
}

export async function updateOrderStatus(id,status) {
    const response = await fetch (`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json", 
        }, 
        body: JSON.stringify({status}),
    });

    if (!response.ok) {
        throw new Error(`Не удалось изменить статус: ${response.status}`);
    }

    return response.json();
}

export async function deleteOrder(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error(`Не удалось удалить заказ: ${response.status}`);
    }
}