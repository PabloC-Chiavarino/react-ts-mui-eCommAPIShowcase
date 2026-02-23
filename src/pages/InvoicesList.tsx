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
    Chip,
} from '@mui/material';
import { invoicesApi } from '../api/services';
import type { Invoice } from '../api/types';

const InvoicesList: React.FC = () => {
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        invoicesApi.getAll()
            .then((data) => {
                setInvoices(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Error al cargar las facturas');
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
                Historial de Facturas
            </Typography>

            <Box sx={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Fecha</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Cliente ID</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 600 }}>Total</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 600 }}>Estado</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {invoices.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">No hay facturas registradas.</TableCell>
                                </TableRow>
                            ) : (
                                invoices.map((invoice) => (
                                    <TableRow key={invoice.id} hover>
                                        <TableCell>#{invoice.id}</TableCell>
                                        <TableCell>{new Date(invoice.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell>{invoice.clientId}</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 600 }}>${invoice.totalPrice.toFixed(2)}</TableCell>
                                        <TableCell align="center">
                                            <Chip label="Pagada" color="success" size="small" variant="outlined" />
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </Box>
    );
};

export default InvoicesList;
