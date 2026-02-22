import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import ProductsList from '../pages/ProductsList';
import ClientsList from '../pages/ClientsList';
import InvoicesList from '../pages/InvoicesList';

const Router = () => {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<ProductsList />} />
                    <Route path="/clients" element={<ClientsList />} />
                    <Route path="/invoices" element={<InvoicesList />} />
                    <Route path="/orders" element={<InvoicesList />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
};

export default Router;
