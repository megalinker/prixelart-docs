//--- File: src/pages/Introduction/Overview.content.ts ---

// This file holds all the translatable content for the Overview page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Introduction & Getting Started",
        description: "This documentation provides a complete technical reference for the Prixelart backend API. It's designed to help developers understand the architecture, set up a local environment, and utilize the API endpoints effectively.",
        coreConceptsTitle: "Core Architectural Concepts",
        coreConceptsP1: "Prixelart is a comprehensive e-commerce platform built with a Node.js, Express, and MongoDB stack. The backend is organized into distinct modules, each responsible for a specific domain. This separation of concerns makes the codebase easier to navigate, maintain, and extend.",
        coreConceptsP2: "The primary modules include:",
        modules: [
            { primary: "Admin & Permissions", secondary: "Handles staff authentication, roles, and the granular permissions that control access to all other modules." },
            { primary: "User & Prixer", secondary: "Manages customer and artist accounts, profiles, and authentication using JWT." },
            { primary: "Accounts & Movements", secondary: "The financial core. This is the digital wallet system, tracking all credits (commissions) and debits for Prixers." },
            { primary: "Products & Arts", secondary: "Manages the digital catalog of physical goods and the creative works that can be applied to them." },
            { primary: "Orders & Order Archive", secondary: "A comprehensive system for processing new orders and managing historical order data for analytics." },
            { primary: "Discounts & Surcharges", secondary: "A flexible engine for applying promotions and fees to products and orders." },
            { primary: "File Uploads", secondary: "A robust pipeline using TUS for resumable uploads and an S3-compatible service for permanent storage and image processing." }
        ],
        quickStartTitle: "Quick Start: Local Development",
        quickStartP1: "Before you begin, ensure you have the following installed on your system:",
        prerequisites: [
            "Node.js (v18.x or later recommended)",
            "Yarn Package Manager",
            "A running MongoDB instance (local or a cloud service like MongoDB Atlas)",
            "Access keys for an S3-compatible object storage service (e.g., DigitalOcean Spaces)."
        ],
        quickStartP2: "Follow these steps to get the server running on your machine:"
    },
    // --- Business Content ---
    business: {
        title: "Platform Overview",
        description: "Welcome to the Prixelart platform documentation. This guide provides a high-level overview of the platform's purpose, core features, and business processes for stakeholders, project managers, and operational teams.",
        whatIsTitle: "What is Prixelart?",
        whatIsP1: "Prixelart is a specialized e-commerce marketplace designed to connect talented artists and creators (known as \"Prixers\") with customers. The platform empowers artists to upload their creative work, which can then be sold on a variety of physical products, from apparel to home decor.",
        whatIsP2: "Our mission is to provide a seamless experience for artists to monetize their creativity and for customers to purchase unique, high-quality goods.",
        keyFeaturesTitle: "Key Platform Features",
        keyFeaturesP1: "The platform is built on four core pillars that work together to support our business operations:",
        features: [
            { primary: "E-commerce Storefront", secondary: "The public-facing website where customers browse the art gallery, customize products, and make purchases." },
            { primary: "Artist (Prixer) Portal", secondary: "A dedicated area for artists to create their profile, upload and manage their artwork, and track their sales and earnings." },
            { primary: "Admin Dashboard", secondary: "The central control center for internal staff. This is where we manage orders, products, users, site content, and view financial analytics." },
            { primary: "Wallet & Commission System", secondary: "An automated financial system that calculates and distributes sales commissions to artists' digital wallets, ensuring timely and accurate payments." }
        ],
        coreWorkflowTitle: "The Core Business Workflow",
        coreWorkflowP1: "These key features work in concert to power our core business loop from creation to commission:",
        workflowSteps: [
            "1. An Artist joins the platform and uploads their creations through the Artist Portal.",
            "2. Our Admin Team reviews the art and makes it available on various products using the Admin Dashboard.",
            "3. A Customer discovers a design on the E-commerce Storefront, places an order, and makes a payment.",
            "4. The order is processed, produced, and shipped, with every step managed in the Admin Dashboard.",
            "5. Once the order is complete, the Wallet & Commission System automatically calculates the artist's earnings and deposits the funds into their digital wallet."
        ],
        nextStepsTitle: "Where to Go Next",
        nextStepsP1: "To understand our operational processes in greater detail, we recommend reading our dedicated business workflow guides:",
        nextStepsLinks: [
            { text: "Guide: The Complete Order Lifecycle", href: "/guides/order-lifecycle" },
            { text: "Guide: Managing Artist Wallets", href: "/guides/prixer-wallet" },
            { text: "Guide: Onboarding a New Artist", href: "/guides/onboarding-prixer" }
        ]
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Introducción y Primeros Pasos",
        description: "Esta documentación proporciona una referencia técnica completa para la API del backend de Prixelart. Está diseñada para ayudar a los desarrolladores a comprender la arquitectura, configurar un entorno local y utilizar los endpoints de la API de manera efectiva.",
        coreConceptsTitle: "Conceptos Arquitectónicos Clave",
        coreConceptsP1: "Prixelart es una plataforma de comercio electrónico integral construida con un stack de Node.js, Express y MongoDB. El backend está organizado en módulos distintos, cada uno responsable de un dominio específico. Esta separación de conceptos hace que el código base sea más fácil de navegar, mantener y extender.",
        coreConceptsP2: "Los módulos principales incluyen:",
        modules: [
            { primary: "Admin y Permisos", secondary: "Maneja la autenticación del personal, los roles y los permisos granulares que controlan el acceso a todos los demás módulos." },
            { primary: "Usuario y Prixer", secondary: "Gestiona las cuentas de clientes y artistas, perfiles y autenticación usando JWT." },
            { primary: "Cuentas y Movimientos", secondary: "El núcleo financiero. Este es el sistema de billetera digital, que rastrea todos los créditos (comisiones) y débitos para los Prixers." },
            { primary: "Productos y Artes", secondary: "Gestiona el catálogo digital de bienes físicos y las obras creativas que se pueden aplicar a ellos." },
            { primary: "Órdenes y Archivo de Órdenes", secondary: "Un sistema integral para procesar nuevas órdenes y gestionar datos históricos de órdenes para analíticas." },
            { primary: "Descuentos y Recargos", secondary: "Un motor flexible para aplicar promociones y tarifas a productos y órdenes." },
            { primary: "Carga de Archivos", secondary: "Un pipeline robusto que utiliza TUS para cargas reanudables y un servicio compatible con S3 para almacenamiento permanente y procesamiento de imágenes." }
        ],
        quickStartTitle: "Inicio Rápido: Desarrollo Local",
        quickStartP1: "Antes de comenzar, asegúrate de tener lo siguiente instalado en tu sistema:",
        prerequisites: [
            "Node.js (se recomienda v18.x o posterior)",
            "Gestor de paquetes Yarn",
            "Una instancia de MongoDB en ejecución (local o un servicio en la nube como MongoDB Atlas)",
            "Claves de acceso para un servicio de almacenamiento de objetos compatible con S3 (p. ej., DigitalOcean Spaces)."
        ],
        quickStartP2: "Sigue estos pasos para poner en marcha el servidor en tu máquina:"
    },
    // --- Business Content ---
    business: {
        title: "Resumen de la Plataforma",
        description: "Bienvenido a la documentación de la plataforma Prixelart. Esta guía proporciona una visión general de alto nivel del propósito de la plataforma, sus características principales y los procesos de negocio para las partes interesadas, gerentes de proyecto y equipos operativos.",
        whatIsTitle: "¿Qué es Prixelart?",
        whatIsP1: "Prixelart es un mercado de comercio electrónico especializado diseñado para conectar a artistas y creadores talentosos (conocidos como \"Prixers\") con los clientes. La plataforma permite a los artistas subir su trabajo creativo, que luego puede venderse en una variedad de productos físicos, desde ropa hasta decoración del hogar.",
        whatIsP2: "Nuestra misión es proporcionar una experiencia fluida para que los artistas moneticen su creatividad y para que los clientes compren productos únicos y de alta calidad.",
        keyFeaturesTitle: "Características Clave de la Plataforma",
        keyFeaturesP1: "La plataforma se basa en cuatro pilares fundamentales que trabajan juntos para respaldar nuestras operaciones comerciales:",
        features: [
            { primary: "Tienda de E-commerce", secondary: "El sitio web público donde los clientes exploran la galería de arte, personalizan productos y realizan compras." },
            { primary: "Portal del Artista (Prixer)", secondary: "Un área dedicada para que los artistas creen su perfil, suban y gestionen sus obras de arte, y hagan seguimiento de sus ventas y ganancias." },
            { primary: "Panel de Administración", secondary: "El centro de control para el personal interno. Aquí es donde gestionamos pedidos, productos, usuarios, contenido del sitio y vemos análisis financieros." },
            { primary: "Sistema de Billetera y Comisiones", secondary: "Un sistema financiero automatizado que calcula y distribuye las comisiones por ventas a las billeteras digitales de los artistas, garantizando pagos puntuales y precisos." }
        ],
        coreWorkflowTitle: "El Flujo de Trabajo Principal del Negocio",
        coreWorkflowP1: "Estas características clave trabajan en conjunto para potenciar nuestro ciclo de negocio principal, desde la creación hasta la comisión:",
        workflowSteps: [
            "1. Un Artista se une a la plataforma y sube sus creaciones a través del Portal del Artista.",
            "2. Nuestro Equipo de Administración revisa el arte y lo hace disponible en varios productos utilizando el Panel de Administración.",
            "3. Un Cliente descubre un diseño en la Tienda de E-commerce, realiza un pedido y efectúa el pago.",
            "4. El pedido se procesa, produce y envía, gestionando cada paso en el Panel de Administración.",
            "5. Una vez que se completa el pedido, el Sistema de Billetera y Comisiones calcula automáticamente las ganancias del artista y deposita los fondos en su billetera digital."
        ],
        nextStepsTitle: "¿A Dónde Ir Ahora?",
        nextStepsP1: "Para comprender nuestros procesos operativos con mayor detalle, recomendamos leer nuestras guías de flujo de trabajo de negocio dedicadas:",
        nextStepsLinks: [
            { text: "Guía: El Ciclo de Vida Completo de una Orden", href: "/guides/order-lifecycle" },
            { text: "Guía: Gestionando la Billetera de un Prixer", href: "/guides/prixer-wallet" },
            { text: "Guía: Incorporando a un Nuevo Artista", href: "/guides/onboarding-prixer" }
        ]
    }
};

export const content = { en, es };

export const codeBlocks = {
    quickStart: `
# 1. Clone the repository
git clone <your-repo-url>
cd prixelart-backend

# 2. Install dependencies using Yarn
yarn install

# 3. Set up your environment variables
# This creates a .env file from the example template
cp .env.example .env

# IMPORTANT: Open the new .env file and fill in the required
# variables, especially MONGO_URI, ADMIN_JWT_SECRET, JWT_SECRET,
# and the DO_SPACES_* keys for file uploads to work.

# 4. Run the development server
# The server will typically run on http://localhost:PORT (see your .env)
yarn dev
`
};