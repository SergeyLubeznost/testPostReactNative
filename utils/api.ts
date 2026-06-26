import {ApiResponse} from "../types/ApiResponse";

export const fetchNews = async (): Promise<ApiResponse[]> => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`);
    }
    const data = await response.json();
    return data as ApiResponse[]; 
  } catch (e) {
    console.error("error data", e);
    throw e; 
  }
};

