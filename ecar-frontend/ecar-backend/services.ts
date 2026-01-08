import { CallApi } from "./call-api";

export const getPosts = async () => {
    const response = await CallApi("posts");
    return response?.data || [];
};

export const getPost = async (id: string) => {
    const response = await CallApi("posts", id);
    return response?.data || null;
};

export const getBrands = async () => {
    const response = await CallApi("brands");
    return response?.data || [];
};

export const getModels = async () => {
    const response = await CallApi("models");
    return response?.data || [];
};

export const getUserFavorites = async (userId?: number) => {
    const endpoint = userId ? `user_favorites/user/${userId}` : "user_favorites";
    const response = await CallApi(endpoint);
    return response?.data || [];
};

export const createUserFavorite = async (id_user: number, id_article: number) => {
    const response = await CallApi("user_favorites", undefined, {
        method: "POST",
        body: JSON.stringify({ id_user, id_article }),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

export const deleteUserFavorite = async (id_user: number, id_article: number) => {
    const response = await CallApi(`user_favorites/${id_user}/${id_article}`, undefined, {
        method: "DELETE"
    });
    return response?.data || null;
};

export const login = async (email: string, password: string) => {
    const response = await CallApi("auth/login", undefined, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

export const register = async (username: string, email: string, password: string) => {
    const response = await CallApi("auth/register", undefined, {
        method: "POST",
        body: JSON.stringify({ username, email, password }),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

// Orders (Cart)
export const getOrders = async () => {
    const response = await CallApi("orders");
    return response?.data || [];
};

export const getOrder = async (id: number) => {
    const response = await CallApi("orders", id);
    return response?.data || null;
};

export const createOrder = async (id_user: number, ttc_price: number, ht_price: number, tva: number) => {
    const response = await CallApi("orders", undefined, {
        method: "POST",
        body: JSON.stringify({ 
            id_user, 
            date_transaction: new Date().toISOString(),
            ttc_price, 
            ht_price, 
            tva 
        }),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

export const updateOrder = async (id: number, data: { ttc_price?: number; ht_price?: number; tva?: number }) => {
    const response = await CallApi("orders", id, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

export const deleteOrder = async (id: number) => {
    const response = await CallApi("orders", id, {
        method: "DELETE"
    });
    return response?.data || null;
};

// Order Details (Cart Items)
export const getOrderDetails = async () => {
    const response = await CallApi("order_details");
    return response?.data || [];
};

export const getOrderDetail = async (id_article: number, id_order: number) => {
    const response = await CallApi(`order_details/${id_article}/${id_order}`, undefined);
    return response?.data || null;
};

export const createOrderDetail = async (id_article: number, id_order: number, quantity: number) => {
    const response = await CallApi("order_details", undefined, {
        method: "POST",
        body: JSON.stringify({ id_article, id_order, quantity }),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

export const updateOrderDetail = async (id_article: number, id_order: number, quantity: number) => {
    const response = await CallApi(`order_details/${id_article}/${id_order}`, undefined, {
        method: "PUT",
        body: JSON.stringify({ quantity }),
        headers: { "Content-Type": "application/json" }
    });
    return response?.data || null;
};

export const deleteOrderDetail = async (id_article: number, id_order: number) => {
    const response = await CallApi(`order_details/${id_article}/${id_order}`, undefined, {
        method: "DELETE"
    });
    return response?.data || null;
};
