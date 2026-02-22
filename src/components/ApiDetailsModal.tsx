import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Divider,
    Paper,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

export interface ModalData {
    title: string;
    endpoint: string;
    jsonSample: any;
    path: string;
}

interface ApiDetailsModalProps {
    open: boolean;
    onClose: () => void;
    data: ModalData | null;
}

const STRUCTURE_DESCRIPTIONS: Record<string, string> = {
    'Productos': `interface Product {
  id: number;
  brand: string;
  description: string;
  code: number;
  stock: number;
  price: number;
}`,
    'Clientes': `interface Client {
  id: number;
  name: string;
  lastName: string;
  email: string;
  docPass: number;
}`,
    'Facturas': `interface Invoice {
  id: number;
  createdAt: string;
  clientId: number;
  orderId: number;
  totalPrice: number;
  invoiceDetails: InvoiceDetail[];
}`,
    'Órdenes': `interface Order {
  id: number;
  open: boolean;
  clientId: number;
}`
};

const ApiDetailsModal: React.FC<ApiDetailsModalProps> = ({ open, onClose, data }) => {
    const navigate = useNavigate();

    if (!data) return null;

    const handleContinue = () => {
        onClose();
        navigate(data.path);
    };

    const CodeBlock = ({ children }: { children: React.ReactNode }) => (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                bgcolor: 'grey.100',
                borderRadius: 1,
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                overflowX: 'auto',
                border: '1px solid',
                borderColor: 'grey.300',
                mb: 2
            }}
        >
            <pre style={{ margin: 0 }}>{children}</pre>
        </Paper>
    );

    const structure = STRUCTURE_DESCRIPTIONS[data.title] || '';

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700 }}>
                Detalles de la API: {data.title}
            </DialogTitle>
            <DialogContent dividers>
                <Box sx={{ mb: 2 }}>
                    <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>
                        Ruta (Endpoint)
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        GET {data.endpoint}
                    </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>
                    Estructura del Objeto
                </Typography>
                <CodeBlock>{structure}</CodeBlock>

                <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>
                    Ejemplo de Respuesta
                </Typography>
                <CodeBlock>{JSON.stringify(data.jsonSample, null, 2)}</CodeBlock>

                <Typography variant="caption" color="text.secondary">
                    * Esta demo utiliza un cliente personalizado basado en <b>Fetch API</b> nativo.
                </Typography>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={onClose} color="inherit">Cerrar</Button>
                <Button onClick={handleContinue} variant="contained" disableElevation>
                    Ver Listado Completo
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ApiDetailsModal;
