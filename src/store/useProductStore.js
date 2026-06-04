import { create } from 'zustand';
import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/products';
const LIMIT = 12;

export const useProductStore = create((set, get) => ({
  products: [],
  currentProduct: null,
  loading: false,
  error: null,
  total: 0,
  
  // Параметры фильтрации/пагинации
  currentPage: 1,
  sortBy: 'title', // дефолтная сортировка
  order: 'asc',

  // Метод для получения списка товаров с учетом пагинации и сортировки
  fetchProducts: async () => {
    set({ loading: true, error: null });
    const { currentPage, sortBy, order } = get();
    const skip = (currentPage - 1) * LIMIT;

    try {
      const response = await axios.get(BASE_URL, {
        params: {
          limit: LIMIT,
          skip: skip,
          sortBy: sortBy,
          order: order
        }
      });
      
      set({ 
        products: response.data.products, 
        total: response.data.total, 
        loading: false 
      });
    } catch (err) {
      set({ error: err.message || 'Что-то пошло не так', loading: false });
    }
  },

  // Метод для получения одного товара по ID
  fetchProductById: async (id) => {
    set({ loading: true, error: null, currentProduct: null });
    try {
      const response = await axios.get(`${BASE_URL}/${id}`);
      set({ currentProduct: response.data, loading: false });
    } catch (err) {
      set({ error: err.message || 'Товар не найден', loading: false });
    }
  },

  // Сеттеры для изменения состояния из компонентов
  setCurrentPage: (page) => {
    set({ currentPage: page });
    get().fetchProducts(); // Перезапрашиваем данные при смене страницы
  },

  setSort: (sortBy, order = 'asc') => {
    set({ sortBy, order, currentPage: 1 }); // Сбрасываем на 1 страницу при смене сортировки
    get().fetchProducts();
  }
}));