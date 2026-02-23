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
import { clientsApi } from '../api/services';
import type { Client } from '../api/types';

const ClientsList: React.FC = () => {
    const [clients, setClients] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        clientsApi.getAll()
            .then((data) => {
                setClients(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Error al cargar los clientes');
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
                Listado de Clientes
            </Typography>

            <Box sx={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ bgcolor: 'rgba(0, 0, 0, 0.02)' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Nombre</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Apellido</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Doc/Pass</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {clients.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">No hay clientes registrados.</TableCell>
                                </TableRow>
                            ) : (
                                clients.map((client) => (
                                    <TableRow key={client.id} hover>
                                        <TableCell>{client.id}</TableCell>
                                        <TableCell>{client.name}</TableCell>
                                        <TableCell>{client.lastName}</TableCell>
                                        <TableCell>{client.email}</TableCell>
                                        <TableCell>{client.docPass}</TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            <Tooltip title="Agregar Cliente">
                <Fab color="primary" aria-label="add" sx={{ position: 'fixed', bottom: 32, right: 32 }}>
                    <AddIcon />
                </Fab>
            </Tooltip>
        </Box>
    );
};

export default ClientsList;
