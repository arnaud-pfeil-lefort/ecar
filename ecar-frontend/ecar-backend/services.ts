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
