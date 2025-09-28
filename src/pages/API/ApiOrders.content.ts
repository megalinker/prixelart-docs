const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Orders",
        description: "This section provides a detailed guide to the API endpoints for orders, analytics, and related configurations. The Order module is central to the platform's e-commerce functionality.",
        keyConcept: "<strong>Key Concept: Statuses are tracked as a tuple array `[StatusEnum, Date]`</strong> to maintain a history of changes. The most recent status is always the last element in the array.",

        modelTitle: "Order Model Overview",
        modelDesc: "The `Order` object is a complex document that captures all information about a customer's purchase. It contains details about the customer, the items purchased (`lines`), payment, shipping, and a history of its status changes. Each `OrderLine` also has its own status, allowing for granular tracking of individual items within a single order.",

        mgmtTitle: "Order Management",
        createAdminTitle: "Create Order (Admin)",
        createAdminDesc: "Creates a new order from an admin panel. The `seller` field is automatically populated with the authenticated admin's full name. Typically used for phone orders or manual entries.",
        createClientTitle: "Create Order (Client)",
        createClientDesc: "Creates a new order from a public-facing client (e.g., e-commerce site). The service will find or create a user based on the provided email/phone and send a confirmation email.",
        readByIdTitle: "Read Order by ID",
        readByIdDesc: "Retrieves a single, complete order document by its MongoDB ObjectId.",
        readByEmailTitle: "Read Orders by User Email",
        readByEmailDesc: "Retrieves all orders associated with the authenticated user's email address.",
        readAllLegacyTitle: "Read All Orders (Legacy)",
        readAllLegacyDesc: "Retrieves orders from the last 5 months, sorted newest first. Replaced by the more flexible `/orders` endpoint for most new features.",
        addVoucherTitle: "Add Payment Voucher",
        addVoucherDesc: "Adds a payment voucher URL to an order. The URL is expected to be uploaded via the TUS server and present in the user's session.",
        updateOrderTitle: "Update Order",
        updateOrderDesc: "Main endpoint for modifying an order. It updates customer details, shipping info, and status. When an order's global status is moved to `Finished` and its payment status is `Paid`, this automatically triggers the `updateOrderAndProcessCommissions` service, which calculates and pays commissions to Prixers.",
        deleteOrderTitle: "Delete Order",
        deleteOrderDesc: "Permanently deletes an order. This is a destructive action and should be used with caution.",

        analyticsTitle: "Analytics & Statistics",
        analyticsDesc: "These endpoints provide aggregated data for dashboards and reports. All endpoints in this section require `orders.readAllOrders` permission.",
        analyticsAlert: "All analytics endpoints accept optional `startDate` and `endDate` URL query parameters in `YYYY-MM-DD` format (e.g., `?startDate=2023-01-01&endDate=2023-01-31`). If omitted, they default to the last 30 days.",
        getByDateTitle: "Get Orders by Date Range",
        getByDateDesc: "The primary endpoint for fetching a list of orders for the admin panel. It allows flexible filtering by date range using query parameters.",
        getGlobalStatsTitle: "Get Global Dashboard Stats",
        getGlobalStatsDesc: "Calculates key metrics for the main dashboard: total sales, total orders, average order value (AOV), units sold, and counts for each order status.",
        getTopItemsTitle: "Get Top Performing Items",
        getTopItemsDesc: "Retrieves the best-selling products based on revenue within the selected date range. Accepts an optional `limit` query parameter.",
        getPerfDataTitle: "Get Performance Data",
        getPerfDataDesc: "These endpoints return sales, units sold, and order counts, grouped by different entities. Ideal for creating leaderboards and performance reports.",
        getAdvancedAnalyticsTitle: "Get Advanced Analytics",
        getAdvancedAnalyticsDesc: "These endpoints provide deeper business insights.",

        paymentShippingTitle: "Payment & Shipping Methods",
        paymentMethodsTitle: "Payment Methods",
        paymentMethodsDesc: "Endpoints for managing the payment options available to customers during checkout.",
        shippingMethodsTitle: "Shipping Methods",
        shippingMethodsDesc: "Endpoints for managing shipping options. They function identically to their payment method counterparts.",

        labels: {
            auth: "Authorization:",
            permission: "Permission Required:",
            reqBody: "Request Body (Order object):",
            reqBodyPartial: "Request Body (Partial Order object):",
            successResponse: "Success Response (200):"
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Order Management & Analytics",
        description: "This module is the operational core of the e-commerce platform. It provides all the tools necessary for the sales and production teams to manage customer orders from the moment of purchase to final delivery, and for leadership to gain valuable insights into business performance.",
        keyFeatureAlert: "<strong>Key Feature: Automatic Commission Payouts.</strong> A core feature of this module is its ability to automatically calculate and pay commissions to artists when an order is finalized, ensuring timely and accurate compensation.",

        lifecycleTitle: "Order Lifecycle Management",
        lifecycleDesc: "The admin panel provides a comprehensive view of all orders. Staff can track and update the status of each order as it moves through the fulfillment process. The system tracks the history of every status change, providing a clear audit trail.",
        step1Title: "1. Order Creation",
        step1Desc: "New orders from the website appear in the admin panel automatically. Staff can also create orders manually for phone or in-person sales.",
        step2Title: "2. Payment Confirmation",
        step2Desc: "The finance team can update an order's payment status (e.g., from 'Pending' to 'Paid') once payment is confirmed.",
        step3Title: "3. Production Tracking",
        step3Desc: "The production team can update the order status to reflect its progress in the workshop (e.g., 'In Production', 'Quality Check', 'Ready to Ship'). This keeps the entire team and the customer informed.",
        step4Title: "4. Fulfillment",
        step4Desc: "Once an order is shipped or delivered, its status is updated accordingly, completing the main fulfillment cycle.",
        step5Title: "5. Finalization & Commission",
        step5Desc: "When an admin marks an order as 'Finished' and 'Paid', the system automatically triggers the commission payout to the artist whose work was sold. This critical step is logged and irreversible to prevent duplicate payments.",

        analyticsTitle: "Sales Analytics & Reporting",
        analyticsDesc: "This module includes a powerful analytics dashboard to provide actionable insights into the business's health and performance. All reports can be filtered by a specific date range.",
        globalDashboard: "Provides a high-level overview with key metrics like Total Sales, Total Orders, Average Order Value (AOV), and Units Sold.",
        perfReports: "Generate leaderboards to see top-performing sellers, artists (Prixers), products, individual art pieces, and even production lines. This helps identify what's popular and who is driving sales.",
        bizInsights: "The system can analyze customer behavior to distinguish between new and returning customers, helping to measure loyalty. It also calculates the average time orders spend in each production stage to identify and address bottlenecks.",

        configTitle: "Configuration: Payment & Shipping Methods",
        configDesc: "Administrators have full control over the payment and shipping options presented to customers at checkout. Through the admin panel, you can:",
        configItem1: "Add or remove payment methods (e.g., Zelle, Bank Transfer, PayPal).",
        configItem2: "Update instructions for manual payment methods.",
        configItem3: "Define available shipping options and their costs (e.g., Local Delivery, National Courier).",
        configItem4: "Activate or deactivate methods as needed."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Órdenes",
        description: "Esta sección proporciona una guía detallada de los endpoints de la API para órdenes, analíticas y configuraciones relacionadas. El módulo de Órdenes es central para la funcionalidad de e-commerce de la plataforma.",
        keyConcept: "<strong>Concepto Clave: Los estados se rastrean como un array de tuplas `[EnumDeEstado, Fecha]`</strong> para mantener un historial de cambios. El estado más reciente es siempre el último elemento del array.",

        modelTitle: "Resumen del Modelo de Orden",
        modelDesc: "El objeto `Order` es un documento complejo que captura toda la información sobre la compra de un cliente. Contiene detalles sobre el cliente, los artículos comprados (`lines`), pago, envío y un historial de sus cambios de estado. Cada `OrderLine` también tiene su propio estado, lo que permite un seguimiento granular de los artículos individuales dentro de una misma orden.",

        mgmtTitle: "Gestión de Órdenes",
        createAdminTitle: "Crear Orden (Admin)",
        createAdminDesc: "Crea una nueva orden desde un panel de administración. El campo `seller` se rellena automáticamente con el nombre completo del administrador autenticado. Se utiliza típicamente para órdenes telefónicas o entradas manuales.",
        createClientTitle: "Crear Orden (Cliente)",
        createClientDesc: "Crea una nueva orden desde un cliente público (p. ej., sitio de e-commerce). El servicio encontrará o creará un usuario basado en el correo/teléfono proporcionado y enviará un correo de confirmación.",
        readByIdTitle: "Leer Orden por ID",
        readByIdDesc: "Recupera un único documento de orden completo por su ObjectId de MongoDB.",
        readByEmailTitle: "Leer Órdenes por Email de Usuario",
        readByEmailDesc: "Recupera todas las órdenes asociadas a la dirección de correo electrónico del usuario autenticado.",
        readAllLegacyTitle: "Leer Todas las Órdenes (Legado)",
        readAllLegacyDesc: "Recupera las órdenes de los últimos 5 meses, ordenadas de más nuevas a más antiguas. Reemplazado por el endpoint más flexible `/orders` para la mayoría de las nuevas funcionalidades.",
        addVoucherTitle: "Añadir Comprobante de Pago",
        addVoucherDesc: "Añade una URL de un comprobante de pago a una orden. Se espera que la URL sea subida a través del servidor TUS y esté presente en la sesión del usuario.",
        updateOrderTitle: "Actualizar Orden",
        updateOrderDesc: "Endpoint principal para modificar una orden. Actualiza los detalles del cliente, información de envío y estado. Cuando el estado global de una orden se cambia a `Finished` y su estado de pago es `Paid`, esto dispara automáticamente el servicio `updateOrderAndProcessCommissions`, que calcula y paga las comisiones a los Prixers.",
        deleteOrderTitle: "Eliminar Orden",
        deleteOrderDesc: "Elimina permanentemente una orden. Esta es una acción destructiva y debe usarse con precaución.",

        analyticsTitle: "Analíticas y Estadísticas",
        analyticsDesc: "Estos endpoints proporcionan datos agregados para dashboards y reportes. Todos los endpoints en esta sección requieren el permiso `orders.readAllOrders`.",
        analyticsAlert: "Todos los endpoints de analíticas aceptan parámetros de consulta opcionales `startDate` y `endDate` en formato `YYYY-MM-DD` (p. ej., `?startDate=2023-01-01&endDate=2023-01-31`). Si se omiten, por defecto son los últimos 30 días.",
        getByDateTitle: "Obtener Órdenes por Rango de Fechas",
        getByDateDesc: "El endpoint principal para obtener una lista de órdenes para el panel de administración. Permite un filtrado flexible por rango de fechas usando parámetros de consulta.",
        getGlobalStatsTitle: "Obtener Estadísticas Globales del Dashboard",
        getGlobalStatsDesc: "Calcula métricas clave para el dashboard principal: ventas totales, órdenes totales, valor promedio de orden (AOV), unidades vendidas y conteos para cada estado de orden.",
        getTopItemsTitle: "Obtener Artículos con Mejor Rendimiento",
        getTopItemsDesc: "Recupera los productos más vendidos basados en ingresos dentro del rango de fechas seleccionado. Acepta un parámetro de consulta opcional `limit`.",
        getPerfDataTitle: "Obtener Datos de Rendimiento",
        getPerfDataDesc: "Estos endpoints devuelven ventas, unidades vendidas y conteos de órdenes, agrupados por diferentes entidades. Ideal para crear tablas de clasificación e informes de rendimiento.",
        getAdvancedAnalyticsTitle: "Obtener Analíticas Avanzadas",
        getAdvancedAnalyticsDesc: "Estos endpoints proporcionan información de negocio más profunda.",

        paymentShippingTitle: "Métodos de Pago y Envío",
        paymentMethodsTitle: "Métodos de Pago",
        paymentMethodsDesc: "Endpoints para gestionar las opciones de pago disponibles para los clientes durante el checkout.",
        shippingMethodsTitle: "Métodos de Envío",
        shippingMethodsDesc: "Endpoints para gestionar las opciones de envío. Funcionan de manera idéntica a sus contrapartes de métodos de pago.",

        labels: {
            auth: "Autorización:",
            permission: "Permiso Requerido:",
            reqBody: "Cuerpo de la Solicitud (Objeto Orden):",
            reqBodyPartial: "Cuerpo de la Solicitud (Objeto Orden parcial):",
            successResponse: "Respuesta Exitosa (200):"
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Gestión de Órdenes y Analíticas",
        description: "Este módulo es el núcleo operativo de la plataforma de e-commerce. Proporciona todas las herramientas necesarias para que los equipos de ventas y producción gestionen los pedidos de los clientes desde el momento de la compra hasta la entrega final, y para que la dirección obtenga información valiosa sobre el rendimiento del negocio.",
        keyFeatureAlert: "<strong>Característica Clave: Pagos de Comisión Automáticos.</strong> Una característica central de este módulo es su capacidad para calcular y pagar automáticamente las comisiones a los artistas cuando una orden se finaliza, asegurando una compensación puntual y precisa.",

        lifecycleTitle: "Gestión del Ciclo de Vida de la Orden",
        lifecycleDesc: "El panel de administración proporciona una vista completa de todas las órdenes. El personal puede rastrear y actualizar el estado de cada orden a medida que avanza en el proceso de cumplimiento. El sistema rastrea el historial de cada cambio de estado, proporcionando una pista de auditoría clara.",
        step1Title: "1. Creación de la Orden",
        step1Desc: "Las nuevas órdenes del sitio web aparecen automáticamente en el panel de administración. El personal también puede crear órdenes manualmente para ventas telefónicas o presenciales.",
        step2Title: "2. Confirmación de Pago",
        step2Desc: "El equipo de finanzas puede actualizar el estado de pago de una orden (p. ej., de 'Pendiente' a 'Pagado') una vez que se confirma el pago.",
        step3Title: "3. Seguimiento de Producción",
        step3Desc: "El equipo de producción puede actualizar el estado de la orden para reflejar su progreso en el taller (p. ej., 'En Producción', 'Control de Calidad', 'Listo para Enviar'). Esto mantiene a todo el equipo y al cliente informados.",
        step4Title: "4. Despacho",
        step4Desc: "Una vez que una orden es enviada o entregada, su estado se actualiza en consecuencia, completando el ciclo principal de cumplimiento.",
        step5Title: "5. Finalización y Comisión",
        step5Desc: "Cuando un administrador marca una orden como 'Finalizada' y 'Pagada', el sistema dispara automáticamente el pago de la comisión al artista cuya obra se vendió. Este paso crítico se registra y es irreversible para evitar pagos duplicados.",

        analyticsTitle: "Analíticas de Ventas y Reportes",
        analyticsDesc: "Este módulo incluye un potente dashboard de analíticas para proporcionar información procesable sobre la salud y el rendimiento del negocio. Todos los reportes pueden ser filtrados por un rango de fechas específico.",
        globalDashboard: "Proporciona una visión general de alto nivel con métricas clave como Ventas Totales, Órdenes Totales, Valor Promedio de Orden (AOV) y Unidades Vendidas.",
        perfReports: "Genera tablas de clasificación para ver los vendedores, artistas (Prixers), productos, piezas de arte individuales e incluso líneas de producción con mejor rendimiento. Esto ayuda a identificar qué es popular y quién está impulsando las ventas.",
        bizInsights: "El sistema puede analizar el comportamiento del cliente para distinguir entre clientes nuevos y recurrentes, ayudando a medir la lealtad. También calcula el tiempo promedio que las órdenes pasan en cada etapa de producción para identificar y abordar cuellos de botella.",

        configTitle: "Configuración: Métodos de Pago y Envío",
        configDesc: "Los administradores tienen control total sobre las opciones de pago y envío que se presentan a los clientes en el checkout. A través del panel de administración, puedes:",
        configItem1: "Añadir o eliminar métodos de pago (p. ej., Zelle, Transferencia Bancaria, PayPal).",
        configItem2: "Actualizar las instrucciones para los métodos de pago manuales.",
        configItem3: "Definir las opciones de envío disponibles y sus costos (p. ej., Delivery Local, Courier Nacional).",
        configItem4: "Activar o desactivar métodos según sea necesario."
    }
};

export const content = { en, es };

export const codeBlocks = {
    orderModelOverview: `
interface Order {
  _id?: ObjectId;
  number?: number;
  lines: OrderLine[]; // Array of items in the order
  createdOn: Date;
  createdBy: string;
  history?: HistoryEntry[];
  consumerDetails?: ConsumerDetails;
  payment: PaymentDetails;
  shipping: ShippingDetails;
  billing: BillingDetails;
  totalUnits: number;
  status: [OrderStatus, Date][]; // History of the OVERALL order status
  subTotal: number;
  tax: Tax[];
  total: number;
  commissionsProcessed?: boolean; // Flag to check if commissions were paid
}

interface OrderLine {
  id: string; // Unique identifier from the cart
  item: Item; // Contains product and art details
  quantity: number;
  pricePerUnit: number;
  subtotal: number;
  status: [OrderStatus, Date][]; // Status history for THIS specific item
}

// OrderStatus Enum: 0:Pending, 1:Impression, 2:Production, 3:ReadyToShip, 4:Delivered, 5:Finished, 6:Paused, 7:Canceled
// GlobalPaymentStatus Enum: 0:Pending, 1:Credited, 2:Paid, 3:Cancelled
`,
    createOrderBody: `
{
  "lines": [
    {
      "id": "cart-item-1",
      "item": {
        "sku": "PROD123-VAR456",
        "art": { "_id": "art_object_id", "artId": "ART-001", "title": "Sunset Over Avila", ... },
        "product": { "_id": "product_object_id", "name": "Classic T-Shirt", "selection": [{"name": "Color", "value": "Black"}], ... },
        "price": "25.00"
      },
      "quantity": 2,
      "pricePerUnit": 25.00,
      "subtotal": 50.00
    }
  ],
  "consumerDetails": { "basic": { "name": "John", "lastName": "Doe", "email": "john.doe@email.com" }, ... },
  "payment": { "total": 58.00, "payment": [], "status": [[0, "2023-10-27T10:00:00.000Z"]] }, // Status 0: Pending
  "shipping": { "method": { "name": "Delivery Caracas" }, ... },
  "billing": { ... },
  "subTotal": 50.00,
  "tax": [{ "name": "IVA", "value": 16, "amount": 8.00 }],
  "total": 58.00,
  "createdBy": "admin_username_or_client_session_id"
}
`,
    updateOrderBody: `
{
  // Example 1: Updating the general order status to "Ready to Ship"
  "status": [
    // ...previous statuses
    [3, "2023-10-27T10:00:00.000Z"] // OrderStatus.ReadyToShip
  ],

  // Example 2: Updating a specific line item's status to "In Production"
  "lines": [
    {
      "id": "cart-item-1",
      // ... other line data
      "status": [
        // ...previous statuses
        [2, "2023-10-26T15:30:00.000Z"] // OrderStatus.Production
      ]
    }
  ],

  // Example 3: Updating payment status to "Paid"
  "payment": {
    // ... other payment details
    "status": [
      [0, "2023-10-26T11:00:00.000Z"], // Was Pending
      [2, "2023-10-26T12:00:00.000Z"]  // Now Paid (Enum value is 2)
    ]
  }
}
`,
    getStatsSuccess: `
{
  "success": true,
  "message": "Global dashboard stats calculated.",
  "result": {
    "totalSales": 15250.75,
    "totalOrders": 120,
    "averageOrderValue": 127.09,
    "unitsSold": 350,
    "orderStatusCounts": {
      "Pending": 10,
      "Production": 45,
      "Finished": 65,
      "Canceled": 5,
      // ... other statuses
    },
    "prevPeriodTotalSales": 12100.50,
    "prevPeriodTotalOrders": 115,
    "totalOrdersAmount": 15250.75,
    "totalPaidAmount": 14500.00,
    "totalPendingAmount": 750.75,
    "totalFinalizedAmount": 13950.00
  }
}
`,
    performanceDataExample: `
{
  "success": true,
  "message": "Seller performance data retrieved.",
  "result": [
    {
      "id": "seller_or_prixer_or_product_id",
      "name": "John Doe", // or "Classic T-Shirt", or "dhenriquez"
      "imageUrl": "https://...", // (Optional: available for prixers/products)
      "totalSales": 5430.50,
      "totalUnits": 85,
      "orderCount": 42
    },
    // ... more items
  ]
}
`,
    createPaymentMethodBody: `
{
  "name": "Zelle",
  "instructions": "Send payment to payment@prixelart.com with order number in the memo.",
  "active": true,
  "createdBy": "admin_username"
}
`,
    createShippingMethodBody: `
{
  "name": "Delivery Caracas (moto)",
  "price": "5.00",
  "active": true,
  "createdBy": "admin_username"
}
`
};