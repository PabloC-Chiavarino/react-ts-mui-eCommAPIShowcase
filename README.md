# eCommerce API Showcase (Front-end)

Este proyecto es una aplicación Dashboard desarrollada con **React**, **TypeScript** y **Material UI (MUI)** para demostrar la funcionalidad de una **eCommerce API REST** desarrollada en Java (Spring Boot + JPA).

## 🚀 Tecnologías Principales

- **Frontend**: React 18
- **Lenguaje**: TypeScript
- **Estética/UI**: Material UI (MUI) v6
- **Build Tool**: Vite
- **Iconografía**: MUI Icons

## ✨ Características Principales

- **Dashboard Interactivo**: Resumen de las entidades principales (Productos, Clientes, Facturas, Órdenes).
- **Detalles de API**: Modal técnico (`ApiDetailsModal`) que muestra el endpoint específico y la estructura del objeto (basada en el backend Java) para cada sección.
- **Visualización de Datos**: Tablas profesionales para el listado de clientes, productos y facturas.
- **Diseño Full-Width**: Interfaz moderna que ocupa el 100% de la pantalla para una mejor experiencia de usuario.
- **Tipado Estricto**: Uso integral de interfaces TypeScript alineadas con los modelos del backend.

## 🛠️ Instalación y Uso

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/PabloC-Chiavarino/react-ts-mui-eCommAPIShowcase.git
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

4. **Variables de Entorno**:
   Asegúrate de configurar la variable `VITE_API_BASE_URL` en tu archivo `.env` para apuntar a la API de Java correspondiente.

## 📁 Estructura del Proyecto

- `src/api`: Cliente de API y definiciones de tipos (`types.ts`).
- `src/components`: Componentes reutilizables como el Sidebar, TopBar y ApiDetailsModal.
- `src/pages`: Vistas principales de la aplicación.
- `src/router`: Configuración de rutas modular.
- `src/theme.ts`: Personalización del tema de Material UI.

---
*Desarrollado como Showcase para demostración de funcionalidades de API REST.*
