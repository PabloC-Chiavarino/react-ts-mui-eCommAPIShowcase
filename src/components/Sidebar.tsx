import React from 'react';
import {
    Toolbar,
    Typography,
    Divider,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import {
    ShoppingCart as ProductsIcon,
    People as ClientsIcon,
    Receipt as InvoicesIcon,
    ListAlt as OrdersIcon,
    Dashboard as HomeIcon,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';

export const MENU_ITEMS = [
    { text: 'Inicio', icon: <HomeIcon />, path: '/' },
    { text: 'Productos', icon: <ProductsIcon />, path: '/products' },
    { text: 'Clientes', icon: <ClientsIcon />, path: '/clients' },
    { text: 'Facturas', icon: <InvoicesIcon />, path: '/invoices' },
    { text: 'Órdenes', icon: <OrdersIcon />, path: '/orders' },
];

interface SidebarProps {
    onItemClick?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onItemClick }) => {
    const location = useLocation();

    return (
        <div>
            <Toolbar>
                <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 800, color: 'primary.main' }}>
                    EC API SHOWCASE
                </Typography>
            </Toolbar>
            <Divider />
            <List sx={{ mt: 5 }}>
                {MENU_ITEMS.map((item) => (
                    <ListItem key={item.text} >
                        <ListItemButton
                            component={Link}
                            to={item.path}
                            selected={location.pathname === item.path}
                            onClick={onItemClick}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: 'rgba(37, 99, 235, 0.08)',
                                    color: 'primary.main',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.main',
                                    },
                                },
                            }}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </div>
    );
};

export default Sidebar;
