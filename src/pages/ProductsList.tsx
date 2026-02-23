import React, { useEffect, useState } from 'react';
import {
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    CircularProgress,
    Box,
    Alert,
    Fab,
    Tooltip,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { productsApi } from '../api/services';
import type { Product } from '../api/types';

const ProductsList: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        productsApi.getAll()
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Error al cargar los productos');
                setLoading(false);
                console.error(err);
            });
    }, []);

    if (loading) {
        return (
            <Box>
                <CircularProgress thickness={5} />
            </Box>
        );
    }

    if (error) {
        return (
            <Box>
                <Alert severity="error">{error}</Alert>;
            </Box>
        )
    }

    return (
        <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <Typography variant="h5" sx={{ fontWeight: 600, position: 'absolute', top: 120, textAlign: 'center', alignSelf: 'center' }}>
                Listado de Productos
            </Typography>

            <Box sx={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>Code</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Descripción</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Marca</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Stock</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Precio</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {products.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">No hay productos disponibles.</TableCell>
                                </TableRow>
                            ) : (
                                products.map((product) => (
                                    <TableRow key={product.id} hover>
                                        <TableCell>{product.code}</TableCell>
                                        <TableCell>{product.description}</TableCell>
                                        <TableCell>{product.brand}</TableCell>
                                        <TableCell align="right">{product.stock}</TableCell>
                                        <TableCell align="right">${product.price.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            <Tooltip title="Agregar Producto">
                <Fab color="primary" aria-label="add" sx={{ position: 'fixed', bottom: 32, right: 32 }}>
                    <AddIcon />
                </Fab>
            </Tooltip>
        </Box>
    );
};

export default ProductsList;
