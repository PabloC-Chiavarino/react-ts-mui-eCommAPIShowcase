import React from 'react';
import { Card, CardContent, Typography, Box, Button } from '@mui/material';

interface DashboardCardProps {
    title: string;
    icon: React.ReactNode;
    description: string;
    onViewDetail: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon, description, onViewDetail }) => {
    return (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            transition: '0.3s',
            '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 }
        }}>
            <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ mb: 2 }}>{icon}</Box>
                <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {description}
                </Typography>
                <Button
                    variant="outlined"
                    fullWidth
                    size="small"
                    onClick={onViewDetail}
                >
                    Ver detalle
                </Button>
            </CardContent>
        </Card>
    );
};

export default DashboardCard;
