import React from 'react';
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import { MENU_ITEMS } from './Sidebar';

interface TopBarProps {
    drawerWidth: number;
    onDrawerToggle: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ drawerWidth, onDrawerToggle }) => {
    const location = useLocation();

    const pageTitle = MENU_ITEMS.find((item) => item.path === location.pathname)?.text || 'Demo API';

    return (
        <AppBar
            position="fixed"
            sx={{
                width: { sm: `calc(100% - ${drawerWidth}px)` },
                ml: { sm: `${drawerWidth}px` },
                boxShadow: 'none',
                backgroundColor: 'background.default',
                color: 'text.primary',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Toolbar>
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={onDrawerToggle}
                    sx={{ mr: 2, display: { sm: 'none' } }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
                    {pageTitle}
                </Typography>
            </Toolbar>
        </AppBar>
    );
};

export default TopBar;
