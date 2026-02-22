import apiClient, { API_PATHS } from './client';
import type { Product, Client, Invoice, Order, OrderEntry } from './types';

export const productsApi = {
    getAll: () => apiClient.get<Product[]>(API_PATHS.PRODUCTS).then(res => res.data),
    getById: (id: number) => apiClient.get<Product>(`${API_PATHS.PRODUCTS}/${id}`).then(res => res.data),
    create: (product: Omit<Product, 'id'>) => apiClient.post<Product>(`${API_PATHS.PRODUCTS}/create`, product).then(res => res.data),
    update: (id: number, product: Product) => apiClient.put<Product>(`${API_PATHS.PRODUCTS}/update/${id}`, product).then(res => res.data),
    delete: (id: number) => apiClient.delete(`${API_PATHS.PRODUCTS}/delete/${id}`).then(res => res.data),
};

export const clientsApi = {
    getAll: () => apiClient.get<Client[]>(API_PATHS.CLIENTS).then(res => res.data),
    getById: (id: number) => apiClient.get<Client>(`${API_PATHS.CLIENTS}/${id}`).then(res => res.data),
    create: (client: Omit<Client, 'id'>) => apiClient.post<Client>(`${API_PATHS.CLIENTS}/create`, client).then(res => res.data),
    update: (id: number, client: Client) => apiClient.put<Client>(`${API_PATHS.CLIENTS}/update/${id}`, client).then(res => res.data),
    delete: (id: number) => apiClient.delete(`${API_PATHS.CLIENTS}/delete/${id}`).then(res => res.data),
};

export const invoicesApi = {
    getAll: () => apiClient.get<Invoice[]>(API_PATHS.INVOICES).then(res => res.data),
    getById: (id: number) => apiClient.get<Invoice>(`${API_PATHS.INVOICES}/${id}`).then(res => res.data),
    createByClient: (clientId: number) => apiClient.post<Invoice>(`${API_PATHS.INVOICES}/create/client/${clientId}`).then(res => res.data),
    delete: (id: number) => apiClient.delete(`${API_PATHS.INVOICES}/delete/${id}`).then(res => res.data),
};

export const ordersApi = {
    getAll: () => apiClient.get<Order[]>(API_PATHS.ORDERS).then(res => res.data),
    getById: (id: number) => apiClient.get<Order>(`${API_PATHS.ORDERS}/${id}`).then(res => res.data),
    addEntry: (clientId: number, entry: OrderEntry) => apiClient.post(`${API_PATHS.ORDERS}/add_entry/${clientId}`, entry).then(res => res.data),
    withdrawEntry: (clientId: number, entry: OrderEntry) => apiClient.delete(`${API_PATHS.ORDERS}/withdraw/entry/${clientId}`, { data: entry }).then(res => res.data),
};
