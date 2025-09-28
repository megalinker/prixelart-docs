const en = {
    title: "Database Schema: `orders` & `orderArchive`",
    description: "The order data is split between two collections: `orders` for modern, active, and ongoing transactions, and `orderArchive` for historical data from a previous version of the application.",
    warning: "Important: All new development should exclusively use the `orders` collection schema. The `orderArchive` collection is read-only for historical and analytical purposes. Do not write new documents to `orderArchive`.",

    orders: {
        title: "`orders` Collection (Active)",
        description: "This collection uses a detailed, structured schema to track every aspect of an order. It supports granular status tracking for both the entire order and individual line items.",
        keyFieldsTitle: "Key Fields in `orders`",
        table: {
            id: "Unique MongoDB identifier for the order.",
            lines: "The core of the order, containing each product/art combination purchased. Each object is an `OrderLine` with fields like:",
            linesItem: "item (Object): Contains the specific art and product details.",
            linesQuantity: "quantity (Number): Units for this line item.",
            linesStatus: "status (Array): A history of OrderStatus tuples for this specific line.",
            status: "An array of `[OrderStatus, Date]` tuples representing the historical states of the overall order. The last element is the current status.",
            payment: "Contains all payment-related information, including the total, payment methods used, and a `status` history array (`[GlobalPaymentStatus, Date]`).",
            shipping: "Contains shipping details, including the chosen method, address, and estimated dates.",
            consumerDetails: "Information about the customer who placed the order.",
            total: "The final, total cost of the order, including subtotal, taxes, and shipping.",
            commissionsProcessed: "A critical flag that prevents duplicate commission payouts. It is set to `true` when an order's global status becomes `Finished` (5) and its payment status is `Paid` (1)."
        }
    },

    orderStatus: {
        title: "OrderStatus Enum Values",
        table: {
            pending: "Order/item is awaiting payment or processing to begin.",
            impression: "Legacy status, may indicate a payment issue.",
            production: "Payment successful, item is being produced.",
            readyToShip: "Item is produced and awaiting carrier pickup.",
            delivered: "Carrier has confirmed delivery.",
            finished: "The order cycle for this item is complete.",
            paused: "Processing is temporarily paused (e.g., stock issue).",
            canceled: "The item was canceled from the order."
        }
    },

    paymentStatus: {
        title: "GlobalPaymentStatus Enum Values",
        table: {
            pending: "Awaiting payment confirmation.",
            paid: "Payment was successful.",
            credited: "Payment credited, ready for processing.",
            cancelled: "The payment was cancelled."
        }
    },

    archive: {
        title: "`orderArchive` Collection (Legacy)",
        description: "This collection contains data from a previous system. Its structure is flatter and less detailed than the modern `orders` collection. It should be treated as a read-only source for historical data.",
        keyFieldsTitle: "Key Fields in `orderArchive`",
        table: {
            orderId: "The human-readable legacy order identifier (e.g., \"PRIX-001234\").",
            requests: "The legacy equivalent of `lines`. Note: Be aware that some fields, like `quantity`, may be stored as a `String` and require casting.",
            status: "A single string for the final status. Lacks historical tracking. Possible values: \"Anulado\", \"Concretado\", \"En producción\", \"Por entregar\", \"Entregado\", etc.",
            payStatus: "A single string for the payment status. Possible values: \"Pagado\", \"Anulado\", \"Obsequio\", \"Abonado\", \"Pendiente\".",
            basicData: "Basic customer information, less structured than `consumerDetails` in the new schema.",
            dollarValue: "The exchange rate of the dollar at the time the order was placed."
        }
    },

    labels: {
        fieldName: "Field Name",
        type: "Type",
        description: "Description",
        enum: "Enum",
        name: "Name"
    }
};

const es = {
    title: "Esquema de Base de Datos: `orders` y `orderArchive`",
    description: "Los datos de las órdenes se dividen en dos colecciones: `orders` para transacciones modernas, activas y en curso, y `orderArchive` para datos históricos de una versión anterior de la aplicación.",
    warning: "Importante: Todo nuevo desarrollo debe utilizar exclusivamente el esquema de la colección `orders`. La colección `orderArchive` es de solo lectura para fines históricos y analíticos. No escriba nuevos documentos en `orderArchive`.",

    orders: {
        title: "Colección `orders` (Activa)",
        description: "Esta colección utiliza un esquema detallado y estructurado para rastrear cada aspecto de una orden. Admite el seguimiento granular del estado tanto para la orden completa como para los artículos individuales.",
        keyFieldsTitle: "Campos Clave en `orders`",
        table: {
            id: "Identificador único de MongoDB para la orden.",
            lines: "El núcleo de la orden, que contiene cada combinación de producto/arte comprada. Cada objeto es un `OrderLine` con campos como:",
            linesItem: "item (Objeto): Contiene los detalles específicos del arte y del producto.",
            linesQuantity: "quantity (Número): Unidades para este artículo de línea.",
            linesStatus: "status (Array): Un historial de tuplas de OrderStatus para esta línea específica.",
            status: "Un array de tuplas `[OrderStatus, Date]` que representa los estados históricos de la orden en general. El último elemento es el estado actual.",
            payment: "Contiene toda la información relacionada con el pago, incluyendo el total, los métodos de pago utilizados y un historial de `status` en un array (`[GlobalPaymentStatus, Date]`).",
            shipping: "Contiene los detalles de envío, incluyendo el método elegido, la dirección y las fechas estimadas.",
            consumerDetails: "Información sobre el cliente que realizó la orden.",
            total: "El costo final y total de la orden, incluyendo subtotal, impuestos y envío.",
            commissionsProcessed: "Una bandera crítica que previene pagos duplicados de comisiones. Se establece en `true` cuando el estado global de una orden se convierte en `Finished` (5) y su estado de pago es `Paid` (1)."
        }
    },

    orderStatus: {
        title: "Valores del Enum OrderStatus",
        table: {
            pending: "La orden/artículo está esperando el pago o que comience el procesamiento.",
            impression: "Estado legado, puede indicar un problema de pago.",
            production: "Pago exitoso, el artículo se está produciendo.",
            readyToShip: "El artículo está producido y esperando ser recogido por el transportista.",
            delivered: "El transportista ha confirmado la entrega.",
            finished: "El ciclo de la orden para este artículo está completo.",
            paused: "El procesamiento está temporalmente en pausa (p. ej., problema de stock).",
            canceled: "El artículo fue cancelado de la orden."
        }
    },

    paymentStatus: {
        title: "Valores del Enum GlobalPaymentStatus",
        table: {
            pending: "Esperando confirmación de pago.",
            paid: "El pago fue exitoso.",
            credited: "Pago acreditado, listo para procesar.",
            cancelled: "El pago fue cancelado."
        }
    },

    archive: {
        title: "Colección `orderArchive` (Legado)",
        description: "Esta colección contiene datos de un sistema anterior. Su estructura es más plana y menos detallada que la colección moderna `orders`. Debe tratarse como una fuente de solo lectura para datos históricos.",
        keyFieldsTitle: "Campos Clave en `orderArchive`",
        table: {
            orderId: "El identificador de orden legado legible por humanos (p. ej., \"PRIX-001234\").",
            requests: "El equivalente legado de `lines`. Nota: Tenga en cuenta que algunos campos, como `quantity`, pueden estar almacenados como `String` y requerir conversión.",
            status: "Una única cadena de texto para el estado final. Carece de seguimiento histórico. Valores posibles: \"Anulado\", \"Concretado\", \"En producción\", \"Por entregar\", \"Entregado\", etc.",
            payStatus: "Una única cadena de texto para el estado del pago. Valores posibles: \"Pagado\", \"Anulado\", \"Obsequio\", \"Abonado\", \"Pendiente\".",
            basicData: "Información básica del cliente, menos estructurada que `consumerDetails` en el nuevo esquema.",
            dollarValue: "La tasa de cambio del dólar en el momento en que se realizó la orden."
        }
    },

    labels: {
        fieldName: "Nombre del Campo",
        type: "Tipo",
        description: "Descripción",
        enum: "Enum",
        name: "Nombre"
    }
};

export const content = { en, es };

export const codeBlocks = {
    orderSchemaExample: `
{
  "_id": ObjectId("6539b6a12a321b4a08f5b18b"),
  "lines": [
    {
      "id": "cart-item-1",
      "item": {
        "sku": "PROD123-VAR456",
        "art": { "_id": "art_obj_id", "artId": "ART-001", "title": "Sunset Over Avila", ... },
        "product": { "_id": "prod_obj_id", "name": "Classic T-Shirt", ... },
        "price": "25.00"
      },
      "quantity": 2,
      "pricePerUnit": 25.00,
      "subtotal": 50.00,
      "status": [
        [0, "2023-10-25T14:30:00.000Z"], // OrderStatus.Pending
        [2, "2023-10-26T10:00:00.000Z"]  // OrderStatus.Production
      ]
    }
  ],
  "createdOn": "2023-10-25T14:30:00.000Z",
  "createdBy": "admin_username",
  "consumerDetails": { ... },
  "payment": {
    "total": 58.00,
    "payment": [ ... ],
    "status": [
        [0, "2023-10-25T14:30:00.000Z"], // GlobalPaymentStatus.Pending
        [1, "2023-10-26T09:00:00.000Z"]  // GlobalPaymentStatus.Paid
    ]
  },
  "shipping": { ... },
  "billing": { ... },
  "totalUnits": 2,
  "status": [
    [0, "2023-10-25T14:30:00.000Z"], // OrderStatus.Pending
    [2, "2023-10-26T10:00:00.000Z"]  // OrderStatus.Production
  ],
  "subTotal": 50.00,
  "tax": [{ "name": "IVA", "value": 16, "amount": 8.00 }],
  "total": 58.00,
  "seller": "John Doe",
  "commissionsProcessed": false
}
`,
    orderArchiveSchemaExample: `
{
  "_id": ObjectId("60d0fe4f5311236168a109ca"),
  "orderId": "PRIX-001234",
  "createdOn": { "$date": "2022-01-15T12:00:00.000Z" },
  "createdBy": "Prixelart Page",
  "subtotal": 100,
  "total": 116,
  "basicData": {
    "firstname": "Jane",
    "lastname": "Doe",
    "email": "jane.doe@example.com"
  },
  "shippingData": { ... },
  "requests": [
    {
      "product": { "name": "Premium Canvas", ... },
      "art": { "title": "Caracas Moon", ... },
      "quantity": "1"
    }
  ],
  "status": "Concretado",
  "payStatus": "Pagado",
  "dollarValue": 4.5
}
`
};