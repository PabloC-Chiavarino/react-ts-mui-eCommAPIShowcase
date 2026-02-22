export interface Product {
    id: number;
    brand: string;
    description: string;
    code: number;
    stock: number;
    price: number;
}

export interface Client {
    id: number;
    name: string;
    lastName: string;
    email: string;
    docPass: number;
    invoices?: Invoice[];
    order?: Order;
}

export interface Order {
    id: number;
    open: boolean;
    invoiceId?: number;
    clientId: number;
}

export interface InvoiceDetail {
    description: string;
    amount: number;
    price: number;
}

export interface Invoice {
    id: number;
    createdAt: string;
    clientId: number;
    orderId: number;
    totalPrice: number;
    invoiceDetails: InvoiceDetail[];
}

export interface OrderEntry {
    productId: number;
    amount: number;
}
