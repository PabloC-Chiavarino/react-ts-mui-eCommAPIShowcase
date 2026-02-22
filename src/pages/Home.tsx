import React, { useState } from 'react';
import { Typography, Grid, Box } from '@mui/material';
import {
    ShoppingCart as ProductsIcon,
    People as ClientsIcon,
    Receipt as InvoicesIcon,
    ListAlt as OrdersIcon,
} from '@mui/icons-material';
import ApiDetailsModal, { type ModalData } from '../components/ApiDetailsModal';
import DashboardCard from '../components/DashboardCard';
import { API_PATHS } from '../api/client';
import type { Product, Client, Invoice, Order } from '../api/types';

interface StatItem extends ModalData {
    icon: React.ReactNode;
    description: string;
}

const Home: React.FC = () => {
    const [selectedDetail, setSelectedDetail] = useState<ModalData | null>(null);

    const stats: StatItem[] = [
        {
            title: 'Productos',
            endpoint: API_PATHS.PRODUCTS,
            path: '/products',
            icon: <ProductsIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
            description: 'Gestiona el inventario de la tienda.',
            jsonSample: {
                id: 1,
                brand: "Logitech",
                description: "Mouse G502",
                code: 1001,
                stock: 50,
                price: 45.99
            } as Product
        },
        {
            title: 'Clientes',
            endpoint: API_PATHS.CLIENTS,
            path: '/clients',
            icon: <ClientsIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
            description: 'Listado y registro de clientes.',
            jsonSample: {
                id: 1,
                name: "Juan",
                lastName: "Perez",
                email: "juan@example.com",
                docPass: 12345678
            } as Client
        },
        {
            title: 'Facturas',
            endpoint: API_PATHS.INVOICES,
            path: '/invoices',
            icon: <InvoicesIcon sx={{ fontSize: 40, color: 'success.main' }} />,
            description: 'Historial de ventas y facturación.',
            jsonSample: {
                id: 101,
                createdAt: "2024-02-21",
                clientId: 1,
                orderId: 50,
                totalPrice: 150.00,
                invoiceDetails: []
            } as Invoice
        },
        {
            title: 'Órdenes',
            endpoint: API_PATHS.ORDERS,
            path: '/orders',
            icon: <OrdersIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
            description: 'Control de pedidos y carritos.',
            jsonSample: {
                id: 50,
                open: true,
                clientId: 1
            } as Order
        },
    ];

    return (
        <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <Box sx={{ position: 'absolute', top: 120, textAlign: 'center', alignSelf: 'center' }}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                    ¡Bienvenido a eCommerce API Showcase!
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Esta aplicación muestra el funcionamiento de la eCommerce API REST integrada con React y Material UI.
                </Typography>
            </Box>

            <Box sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Grid container spacing={3}>
                    {stats.map((stat) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.title}>
                            <DashboardCard
                                title={stat.title}
                                icon={stat.icon}
                                description={stat.description}
                                onViewDetail={() => setSelectedDetail(stat)}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Box>

            <ApiDetailsModal
                open={selectedDetail !== null}
                onClose={() => setSelectedDetail(null)}
                data={selectedDetail}
            />
        </Box >
    );
};

export default Home;
