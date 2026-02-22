const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_PATHS = {
  PRODUCTS: import.meta.env.VITE_ENDPOINT_PRODUCTS,
  CLIENTS: import.meta.env.VITE_ENDPOINT_CLIENTS,
  INVOICES: import.meta.env.VITE_ENDPOINT_INVOICES,
  ORDERS: import.meta.env.VITE_ENDPOINT_ORDERS,
};

const apiClient = {
  get: async <T>(url: string) => {
    const response = await fetch(`${BASE_URL}${url}`);
    console.log(response);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return { data: data as T };
  },
  post: async <T>(url: string, body?: any) => {
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return { data: data as T };
  },
  put: async <T>(url: string, body?: any) => {
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return { data: data as T };
  },
  delete: async <T>(url: string, options?: { data?: any }) => {
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: options?.data ? JSON.stringify(options.data) : undefined,
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return { data: data as T };
  },
};

export default apiClient;
