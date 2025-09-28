//--- File: src/pages/Guides/GuideOrderLifecycle.content.ts ---

// This file holds all the translatable content for the GuideOrderLifecycle page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Advanced Guide: The Complete Order Lifecycle",
        description: "This guide walks through the entire journey of an order in the Prixelart system, from initial creation to final commission payout. Understanding this flow is crucial for developers working on e-commerce, admin dashboards, or financial reporting features.",
        
        overviewTitle: "Lifecycle Overview",
        overviewDesc1: "The order lifecycle is managed through a series of status updates. The system tracks three primary types of statuses, stored as arrays of tuples `[EnumValue, Date]` to maintain a history:",
        overviewList1: "<strong>Overall Order Status (`Order.status`):</strong> The high-level status of the entire order (e.g., Pending, In Production, Finished).",
        overviewList2: "<strong>Payment Status (`Order.payment.status`):</strong> The financial status of the order (e.g., Pending, Credited, Paid).",
        overviewList3: "<strong>Line Item Status (`Order.lines[n].status`):</strong> The status of each individual item within the order, allowing for granular production tracking.",
        overviewDesc2: "The lifecycle culminates in an automated commission payout to the artist (Prixer) once specific status conditions are met.",

        workflowStepsTitle: "Workflow Steps",
        
        step1Title: "Step 1: Order Creation",
        step1Desc1: "An order is initiated via the `/order/createv2` endpoint. The client sends a payload containing the items, customer info, and selected shipping/payment methods. (An admin-only `/order/create` endpoint also exists for manual creation).",
        step1Desc2: "The backend's `createOrder` service performs several critical actions:",
        step1BackendAction1: "Validates that every line item has an associated `art` object.",
        step1BackendAction2: "For each line item, it securely recalculates the price using `getVariantPrice`, ignoring any prices sent from the client. This prevents price manipulation.",
        step1BackendAction3: "Finds an existing customer record by email/phone or creates a new one using `findOrCreateClient`.",
        step1BackendAction4: "Calculates final totals (subtotal, taxes, shipping, etc.).",
        step1BackendAction5: "Saves the new order document to the `orders` collection with initial statuses set to `Pending`.",
        step1BackendAction6: "Sends a confirmation email to the customer via `sendEmail`.",
        step1ResultingDoc: "Resulting Document in Database:",

        step2Title: "Step 2: Payment Confirmation",
        step2Desc1: "Once payment is received (e.g., via a webhook from a payment gateway or manual confirmation by an admin), the order's payment status is updated. A common flow is moving from `Pending` to `Credited`.",
        step2Alert: "The `GlobalPaymentStatus.Credited` status signifies that funds have been received but may not yet be cleared for payout (e.g., holding periods). The final `Paid` status is used when funds are fully settled.",

        step3Title: "Step 3: Production & Fulfillment",
        step3Desc1: "As the order moves through the workshop, an admin updates the status of the overall order and/or individual line items. This provides transparency to the customer and internal teams.",
        step3Desc2: "This process continues through various stages like `Production`, `ReadyToShip`, and `Delivered`. Each update pushes a new status tuple onto the corresponding status history array.",

        step4Title: "Step 4: Completion & Commission Payout",
        step4Desc1: "This is the final and most critical step. An admin makes a final update to mark the order as `Finished` and the payment as fully `Paid`.",
        step4AlertTitle: "This is the trigger point.",
        step4AlertDesc: "When the `updateOrder` endpoint receives a request that sets the latest `status` to `Finished` AND the latest `payment.status` to `Paid`, the `updateOrderAndProcessCommissions` service function is activated.",
        step4Desc2: "The service then performs the following actions within a single database transaction:",
        step4CommissionAction1: "Checks if commissions have already been processed by looking at the `commissionsProcessed` flag. If `true`, it stops.",
        step4CommissionAction2: "Iterates through each `OrderLine` in the order.",
        step4CommissionAction3: "For each item, it fetches the full `Art` document to find a specific `comission` rate. If no valid rate is found on the art piece, it defaults to 10%.",
        step4CommissionAction4: "Calculates the commission amount based on the line item's calculated `pricePerUnit` and `quantity`.",
        step4CommissionAction5: "Finds the artist's (`Prixer`) user document to get their associated `account` (wallet) ID.",
        step4CommissionAction6: "Creates a new document in the `movements` collection of type `Depósito` for the commission amount.",
        step4CommissionAction7: "Atomically increments (`$inc`) the `balance` in the artist's corresponding `account` document.",
        step4CommissionAction8: "Sets the `commissionsProcessed` flag on the order to `true` to prevent double payments.",
        step4Desc3: "Because these actions occur within a transaction, the entire process either succeeds completely or fails entirely, ensuring the financial integrity of the system."
    },
    // --- Business Content ---
    business: {
        title: "Business Workflow: The Order Lifecycle",
        description: "This guide outlines the standard business process for an order, from the moment a customer makes a purchase to the final payment of commissions to the artist. This workflow ensures operational efficiency, customer satisfaction, and accurate financial tracking.",
        
        overviewTitle: "Lifecycle Overview",
        overviewDesc1: "To maintain clarity, every order tracks its progress through several key statuses:",
        overviewList1: "<strong>Overall Order Status:</strong> The primary stage of the order in the fulfillment pipeline (e.g., Pending, In Production, Shipped).",
        overviewList2: "<strong>Payment Status:</strong> The financial state of the order (e.g., Awaiting Payment, Paid).",
        overviewList3: "<strong>Item Status:</strong> For orders with multiple items, each item's individual production status can be tracked separately.",
        overviewDesc2: "The process is designed to culminate in an automated commission payout to the artist once the order is fully completed and paid for.",

        workflowStepsTitle: "The Standard Operating Procedure",

        step1Title: "Step 1: A New Order is Placed",
        step1Desc: "When a customer completes their purchase, a new order automatically appears in the admin dashboard. The system assigns it an initial status of \"Pending\" and \"Awaiting Payment\".",

        step2Title: "Step 2: Payment is Confirmed",
        step2Desc: "The finance or sales team verifies that the customer's payment has been received. An administrator then updates the order's payment status in the dashboard to \"Credited\" or \"Paid\". This action signals to the production team that it is safe to begin work.",

        step3Title: "Step 3: Production and Fulfillment",
        step3Desc: "As the production team works on the order, administrators update its status in the dashboard. This includes stages like \"In Production,\" \"Quality Check,\" and \"Ready to Ship.\" These updates provide real-time visibility for both internal teams and the customer, who can track their order's progress.",

        step4Title: "Step 4: Order Completion & Automated Artist Payout",
        step4Desc1: "This is the final operational step. Once the order has been successfully delivered to the customer, an administrator marks the order with a final status like \"Finished\" or \"Delivered\" and confirms the payment status is \"Paid\".",
        step4AlertTitle: "Automatic Payout Trigger",
        step4AlertDesc: "The combination of an order being marked as <Box component=\"span\" sx={{ fontWeight: 'bold' }}>\"Finished\"</Box> and <Box component=\"span\" sx={{ fontWeight: 'bold' }}>\"Paid\"</Box> is the trigger for the system to automatically process the artist's commission.",
        step4Desc2: "Once triggered, the system automatically performs these financial actions:",
        step4FinancialAction1: "Calculates the correct commission for the artist based on the sale price.",
        step4FinancialAction2: "Creates a new transaction record in the financial ledger.",
        step4FinancialAction3: "Deposits the commission amount directly into the artist's digital wallet.",
        step4FinancialAction4: "Marks the order internally to prevent any accidental duplicate payments.",
        step4Desc3: "This automated process ensures that artists are paid accurately and promptly, maintaining the integrity of the platform's financial system."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Guía Avanzada: El Ciclo de Vida Completo de una Orden",
        description: "Esta guía recorre todo el viaje de una orden en el sistema de Prixelart, desde la creación inicial hasta el pago final de la comisión. Entender este flujo es crucial para los desarrolladores que trabajan en el e-commerce, los paneles de administración o las funciones de informes financieros.",
        
        overviewTitle: "Resumen del Ciclo de Vida",
        overviewDesc1: "El ciclo de vida de la orden se gestiona a través de una serie de actualizaciones de estado. El sistema rastrea tres tipos principales de estados, almacenados como arreglos de tuplas `[ValorEnum, Fecha]` para mantener un historial:",
        overviewList1: "<strong>Estado General de la Orden (`Order.status`):</strong> El estado de alto nivel de toda la orden (p. ej., Pendiente, En Producción, Finalizada).",
        overviewList2: "<strong>Estado del Pago (`Order.payment.status`):</strong> El estado financiero de la orden (p. ej., Pendiente, Acreditado, Pagado).",
        overviewList3: "<strong>Estado del Artículo (`Order.lines[n].status`):</strong> El estado de cada artículo individual dentro de la orden, permitiendo un seguimiento granular de la producción.",
        overviewDesc2: "El ciclo de vida culmina en un pago de comisión automatizado al artista (Prixer) una vez que se cumplen condiciones de estado específicas.",

        workflowStepsTitle: "Pasos del Flujo de Trabajo",
        
        step1Title: "Paso 1: Creación de la Orden",
        step1Desc1: "Una orden se inicia a través del endpoint `/order/createv2`. El cliente envía un payload con los artículos, la información del cliente y los métodos de envío/pago seleccionados. (También existe un endpoint `/order/create` solo para administradores para la creación manual).",
        step1Desc2: "El servicio `createOrder` del backend realiza varias acciones críticas:",
        step1BackendAction1: "Valida que cada artículo de la línea tenga un objeto `art` asociado.",
        step1BackendAction2: "Para cada artículo, recalcula de forma segura el precio usando `getVariantPrice`, ignorando cualquier precio enviado desde el cliente. Esto previene la manipulación de precios.",
        step1BackendAction3: "Busca un registro de cliente existente por correo/teléfono o crea uno nuevo usando `findOrCreateClient`.",
        step1BackendAction4: "Calcula los totales finales (subtotal, impuestos, envío, etc.).",
        step1BackendAction5: "Guarda el nuevo documento de la orden en la colección `orders` con los estados iniciales establecidos en `Pending` (Pendiente).",
        step1BackendAction6: "Envía un correo de confirmación al cliente a través de `sendEmail`.",
        step1ResultingDoc: "Documento Resultante en la Base de Datos:",

        step2Title: "Paso 2: Confirmación del Pago",
        step2Desc1: "Una vez que se recibe el pago (p. ej., a través de un webhook de una pasarela de pago o confirmación manual de un administrador), se actualiza el estado de pago de la orden. Un flujo común es pasar de `Pending` a `Credited` (Acreditado).",
        step2Alert: "El estado `GlobalPaymentStatus.Credited` significa que los fondos han sido recibidos pero pueden no estar aún disponibles para el pago (p. ej., períodos de retención). El estado final `Paid` (Pagado) se utiliza cuando los fondos están completamente liquidados.",

        step3Title: "Paso 3: Producción y Despacho",
        step3Desc1: "A medida que la orden avanza en el taller, un administrador actualiza el estado de la orden general y/o de los artículos individuales. Esto proporciona transparencia al cliente y a los equipos internos.",
        step3Desc2: "Este proceso continúa a través de varias etapas como `Production` (Producción), `ReadyToShip` (Listo para Enviar) y `Delivered` (Entregado). Cada actualización añade una nueva tupla de estado al arreglo de historial de estado correspondiente.",

        step4Title: "Paso 4: Finalización y Pago de Comisión",
        step4Desc1: "Este es el paso final y más crítico. Un administrador realiza una actualización final para marcar la orden como `Finished` (Finalizada) y el pago como completamente `Paid` (Pagado).",
        step4AlertTitle: "Este es el punto de activación.",
        step4AlertDesc: "Cuando el endpoint `updateOrder` recibe una solicitud que establece el último `status` a `Finished` Y el último `payment.status` a `Paid`, se activa la función de servicio `updateOrderAndProcessCommissions`.",
        step4Desc2: "El servicio entonces realiza las siguientes acciones dentro de una única transacción de base de datos:",
        step4CommissionAction1: "Verifica si las comisiones ya han sido procesadas revisando la bandera `commissionsProcessed`. Si es `true`, se detiene.",
        step4CommissionAction2: "Itera a través de cada `OrderLine` en la orden.",
        step4CommissionAction3: "Para cada artículo, obtiene el documento completo de `Art` para encontrar una tasa de `comission` específica. Si no se encuentra una tasa válida en la pieza de arte, se usa un valor por defecto del 10%.",
        step4CommissionAction4: "Calcula el monto de la comisión basado en el `pricePerUnit` y la `quantity` calculados del artículo.",
        step4CommissionAction5: "Busca el documento de usuario del artista (`Prixer`) para obtener su ID de `account` (billetera) asociado.",
        step4CommissionAction6: "Crea un nuevo documento en la colección `movements` de tipo `Depósito` por el monto de la comisión.",
        step4CommissionAction7: "Incrementa atómicamente (`$inc`) el `balance` en el documento de `account` correspondiente del artista.",
        step4CommissionAction8: "Establece la bandera `commissionsProcessed` de la orden en `true` para prevenir pagos duplicados.",
        step4Desc3: "Debido a que estas acciones ocurren dentro de una transacción, todo el proceso tiene éxito por completo o falla por completo, asegurando la integridad financiera del sistema."
    },
    // --- Business Content ---
    business: {
        title: "Flujo de Trabajo de Negocio: El Ciclo de Vida de la Orden",
        description: "Esta guía describe el proceso de negocio estándar para una orden, desde el momento en que un cliente realiza una compra hasta el pago final de comisiones al artista. Este flujo de trabajo garantiza la eficiencia operativa, la satisfacción del cliente y un seguimiento financiero preciso.",
        
        overviewTitle: "Resumen del Ciclo de Vida",
        overviewDesc1: "Para mantener la claridad, cada orden rastrea su progreso a través de varios estados clave:",
        overviewList1: "<strong>Estado General de la Orden:</strong> La etapa principal de la orden en el proceso de despacho (p. ej., Pendiente, En Producción, Enviado).",
        overviewList2: "<strong>Estado del Pago:</strong> El estado financiero de la orden (p. ej., Esperando Pago, Pagado).",
        overviewList3: "<strong>Estado del Artículo:</strong> Para órdenes con múltiples artículos, el estado de producción de cada artículo individual puede ser rastreado por separado.",
        overviewDesc2: "El proceso está diseñado para culminar en un pago de comisión automatizado al artista una vez que la orden está completamente finalizada y pagada.",

        workflowStepsTitle: "El Procedimiento Operativo Estándar",

        step1Title: "Paso 1: Se Realiza una Nueva Orden",
        step1Desc: "Cuando un cliente completa su compra, una nueva orden aparece automáticamente en el panel de administración. El sistema le asigna un estado inicial de \"Pendiente\" y \"Esperando Pago\".",

        step2Title: "Paso 2: Se Confirma el Pago",
        step2Desc: "El equipo de finanzas o ventas verifica que el pago del cliente ha sido recibido. Un administrador luego actualiza el estado de pago de la orden en el panel a \"Acreditado\" o \"Pagado\". Esta acción le indica al equipo de producción que es seguro comenzar a trabajar.",

        step3Title: "Paso 3: Producción y Despacho",
        step3Desc: "Mientras el equipo de producción trabaja en la orden, los administradores actualizan su estado en el panel. Esto incluye etapas como \"En Producción\", \"Control de Calidad\" y \"Listo para Enviar\". Estas actualizaciones proporcionan visibilidad en tiempo real tanto para los equipos internos como para el cliente, quien puede seguir el progreso de su orden.",

        step4Title: "Paso 4: Finalización de la Orden y Pago Automatizado al Artista",
        step4Desc1: "Este es el paso operativo final. Una vez que la orden ha sido entregada exitosamente al cliente, un administrador marca la orden con un estado final como \"Finalizada\" o \"Entregada\" y confirma que el estado del pago es \"Pagado\".",
        step4AlertTitle: "Activador de Pago Automático",
        step4AlertDesc: "La combinación de una orden marcada como <Box component=\"span\" sx={{ fontWeight: 'bold' }}>\"Finalizada\"</Box> y <Box component=\"span\" sx={{ fontWeight: 'bold' }}>\"Pagada\"</Box> es el activador para que el sistema procese automáticamente la comisión del artista.",
        step4Desc2: "Una vez activado, el sistema realiza automáticamente estas acciones financieras:",
        step4FinancialAction1: "Calcula la comisión correcta para el artista basada en el precio de venta.",
        step4FinancialAction2: "Crea un nuevo registro de transacción en el libro contable financiero.",
        step4FinancialAction3: "Deposita el monto de la comisión directamente en la billetera digital del artista.",
        step4FinancialAction4: "Marca la orden internamente para prevenir pagos duplicados accidentales.",
        step4Desc3: "Este proceso automatizado asegura que los artistas sean pagados de manera precisa y puntual, manteniendo la integridad del sistema financiero de la plataforma."
    }
};

export const content = { en, es };

export const codeBlocks = {
    orderCreationRequest: `
// POST /order/createv2
{
  "lines": [
    {
      "item": {
        "art": { "_id": "art_object_id", ... },
        "product": { "_id": "product_object_id", "selection": [...], ... }
      },
      "quantity": 1,
      // pricePerUnit and subtotal are calculated on the backend
    }
  ],
  "consumerDetails": { "basic": { "email": "customer@example.com", ... } },
  "shipping": { "method": { "_id": "shipping_method_id" }, ... },
  "payment": { 
    "payment": [{ "method": { "_id": "payment_method_id" } }],
    // Initial statuses are set by the backend
  },
  // Totals are calculated on the backend
}
`,
    initialOrderDocument: `
{
  "_id": "order_object_id",
  "lines": [
    {
      "id": "...",
      "status": [[0, "2023-10-28T..."]], // OrderStatus.Pending
      "pricePerUnit": 25.00, // Price calculated by the backend
      "subtotal": 25.00
    }
  ],
  "payment": {
    "status": [[0, "2023-10-28T..."]], // GlobalPaymentStatus.Pending
    ...
  },
  "status": [[0, "2023-10-28T..."]], // OrderStatus.Pending
  "commissionsProcessed": false,
  ...
}
`,
    updatePaymentStatus: `
// PUT /order/update/order_object_id
{
  "payment": {
    // Other payment details remain the same
    "status": [
      [0, "2023-10-28T..."], // Previous status
      [2, "2023-10-29T..."]  // New status: GlobalPaymentStatus.Credited
    ]
  }
}
`,
    updateItemAndOrderStatus: `
// PUT /order/update/order_object_id
{
  // Update a specific line item to "In Production"
  "lines": [
    {
      "id": "cart-item-id-123",
      // ... other line data
      "status": [
        [0, "2023-10-28T..."],
        [2, "2023-10-30T..."] // OrderStatus.Production
      ]
    }
  ],

  // Update the overall order status to "In Production"
  "status": [
    [0, "2023-10-28T..."],
    [2, "2023-10-30T..."] // OrderStatus.Production
  ]
}
`,
    finalUpdateForCommission: `
// PUT /order/update/order_object_id
{
  // Final payment confirmation
  "payment": {
    "status": [
      [0, "2023-10-28T..."],
      [2, "2023-10-29T..."],
      [1, "2023-11-05T..."] // GlobalPaymentStatus.Paid
    ]
  },
  // Final order status
  "status": [
    // ... intermediate statuses
    [5, "2023-11-05T..."] // OrderStatus.Finished
  ]
}
`
};