// This file holds all the translatable content for the ApiMovements page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Movements (Transactions)",
        description: "The Movements API handles all financial transactions related to user and Prixer wallets (Accounts). This includes creating deposits/withdrawals, reading transaction histories, and reversing movements. All critical operations are designed to be transactional to ensure data integrity.",

        createMovementTitle: "Create Movement",
        createMovementDesc: "Creates a new financial movement and transactionally updates the balance of the target account. This is the primary endpoint for adding or subtracting funds from a wallet.",

        readMovementsTitle: "Read Movements",
        readByAccountUserTitle: "Read Movements by Account (User)",
        readByAccountUserDesc: "Retrieves the entire transaction history for a specific account. Intended for authenticated users to see their own transaction history.",
        readByPrixerAdminTitle: "Read Movements by Prixer (Admin)",
        readByPrixerAdminDesc: "Functionally identical to `readByAccount` but uses Admin authentication. Retrieves the transaction history for any specific account.",
        readAllPaginatedTitle: "Read All Movements (Paginated)",
        readAllPaginatedDesc: "Retrieves a paginated, sortable, and filterable list of all movements in the system. Essential for admin dashboards and auditing.",
        readByIdTitle: "Read Movement by ID",
        readByIdDesc: "Retrieves a single movement by its unique MongoDB ObjectId.",

        reverseMovementTitle: "Reverse Movement",
        reverseMovementDesc: "Reverses a movement. This action transactionally deletes the original movement and updates the corresponding account balance. For example, reversing a 'Depósito' will subtract the value from the balance.",

        transactionalNote: "<strong>Transactional Integrity:</strong> This operation is atomic. Both the movement creation/deletion and the account balance update must succeed, or both will be rolled back.",
        fileUploadNote: "<strong>File Uploads:</strong> This endpoint can optionally associate a file with the movement (e.g., a PDF receipt). The file must be uploaded first via the TUS server. The controller will automatically look for a file with `purpose: \"MovementItem\"` in the session and attach its URL to the `item` field of the created movement.",

        labels: {
            auth: "Authentication",
            adminRequired: "Requires a valid Admin session cookie (`adminToken`).",
            userRequired: "Requires a valid User session cookie (`token`).",
            permissionRequired: "Permission Required:",
            reqBody: "Request Body:",
            responses: "Responses:",
            query_params: "Query Parameters:",
            path_params: "Path Parameters:",
            success201: "Success Response (201):",
            success200: "Success Response (200):",
            successReverse: "The body contains the original movement that was successfully reversed and deleted.",
            destinatary: "<strong>string (required)</strong> - The `_id` of the target Account (Wallet).",
            description: "<strong>string (required)</strong> - A clear description of the transaction for auditing.",
            type: "<strong>string (required)</strong> - Must be either `\"Depósito\"` or `\"Retiro\"`.",
            value: "<strong>number (required)</strong> - The monetary value of the movement. Must be greater than zero.",
            order: "<strong>string (optional)</strong> - The `ObjectId` of a related Order.",
            page: "number (optional, default: 1): The page number to retrieve.",
            limit: "number (optional, default: 10): The number of movements per page.",
            sortBy: "string (optional, default: 'date'): Field to sort by. Valid options: date, description, type, value.",
            sortOrder: "'asc' | 'desc' (optional, default: 'desc'): Sort direction.",
            filterType: "'Depósito' | 'Retiro' (optional): Filter by movement type.",
            search: "string (optional): Case-insensitive search on the movement description.",
            filterDestinatary: "string (optional): Filter by a specific account ID.",
            paramId: "id (string, required): The MongoDB ObjectId of the movement."
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Transaction Ledger",
        description: "The Transaction Ledger is the financial heart of the Prixer payment system. It provides a complete, auditable record of every financial event that affects an artist's wallet, ensuring transparency and accuracy for both administrators and artists.",

        businessValueTitle: "Key Business Value",
        feature1: "Full Transparency",
        feature1Desc: "Every change to a wallet balance is recorded, providing a clear history for artists and admins.",
        feature2: "Financial Accuracy",
        feature2Desc: "Transactional operations prevent data corruption, ensuring wallet balances are always correct.",
        feature3: "Complete Audit Trail",
        feature3Desc: "The ledger serves as an immutable record for financial audits, dispute resolution, and historical reporting.",

        coreProcessesTitle: "Core Processes",
        process1: "Automated Commission Deposits",
        process1Desc: "When the Orders Module marks an order as 'Finished' and 'Paid', the system automatically calculates the artist's commission and creates a 'Deposit' record in this ledger. This ensures artists are paid promptly and accurately for every sale.",
        process2: "Withdrawals & Payouts",
        process2Desc: "When an artist requests a payout, an administrator uses this module to record a 'Withdrawal'. This deducts the amount from their wallet balance and serves as the official record that the payment was processed.",
        process3: "Manual Adjustments & Bonuses",
        process3Desc: "Administrators can make manual adjustments, such as adding a bonus or correcting a past transaction. Every adjustment is recorded with a clear description for auditing purposes.",
        process4: "Reversing a Transaction",
        process4Desc: "If a mistake is made (e.g., an incorrect commission amount), an administrator can reverse a transaction. This action removes the original record and corrects the artist's wallet balance, maintaining a clean financial history.",

        viewingHistoryTitle: "Viewing Transaction History",
        viewingHistoryDesc: "Both artists (on their personal dashboard) and administrators (on the main dashboard) can view the complete transaction history for any wallet. The ledger provides detailed, filterable, and sortable information for each transaction, including:",
        historyPoint1: "The exact date and time of the transaction.",
        historyPoint2: "A clear description (e.g., \"Commission for Order #12345\").",
        historyPoint3: "The type of transaction (Deposit or Withdrawal).",
        historyPoint4: "The monetary amount.",
        financialIntegrityNote: "<strong>Financial Integrity:</strong> To ensure accuracy, an artist's wallet balance can only be changed by creating a corresponding transaction record in this ledger. This creates an unbreakable audit trail for all funds."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Movimientos (Transacciones)",
        description: "La API de Movimientos maneja todas las transacciones financieras relacionadas con las billeteras (Cuentas) de usuarios y Prixers. Esto incluye la creación de depósitos/retiros, la lectura de historiales de transacciones y la reversión de movimientos. Todas las operaciones críticas están diseñadas para ser transaccionales para garantizar la integridad de los datos.",

        createMovementTitle: "Crear Movimiento",
        createMovementDesc: "Crea un nuevo movimiento financiero y actualiza transaccionalmente el saldo de la cuenta de destino. Este es el endpoint principal para agregar o restar fondos de una billetera.",

        readMovementsTitle: "Leer Movimientos",
        readByAccountUserTitle: "Leer Movimientos por Cuenta (Usuario)",
        readByAccountUserDesc: "Recupera el historial completo de transacciones para una cuenta específica. Destinado a que los usuarios autenticados vean su propio historial de transacciones.",
        readByPrixerAdminTitle: "Leer Movimientos por Prixer (Admin)",
        readByPrixerAdminDesc: "Funcionalmente idéntico a `readByAccount` pero utiliza autenticación de Administrador. Recupera el historial de transacciones para cualquier cuenta específica.",
        readAllPaginatedTitle: "Leer Todos los Movimientos (Paginado)",
        readAllPaginatedDesc: "Recupera una lista paginada, ordenable y filtrable de todos los movimientos en el sistema. Esencial para los paneles de administración y auditoría.",
        readByIdTitle: "Leer Movimiento por ID",
        readByIdDesc: "Recupera un único movimiento por su ObjectId de MongoDB.",

        reverseMovementTitle: "Revertir Movimiento",
        reverseMovementDesc: "Revierte un movimiento. Esta acción elimina transaccionalmente el movimiento original y actualiza el saldo de la cuenta correspondiente. Por ejemplo, revertir un 'Depósito' restará el valor del saldo.",

        transactionalNote: "<strong>Integridad Transaccional:</strong> Esta operación es atómica. Tanto la creación/eliminación del movimiento como la actualización del saldo de la cuenta deben tener éxito, o ambos se revertirán.",
        fileUploadNote: "<strong>Carga de Archivos:</strong> Este endpoint puede asociar opcionalmente un archivo con el movimiento (p. ej., un recibo en PDF). El archivo debe subirse primero a través del servidor TUS. El controlador buscará automáticamente un archivo con `purpose: \"MovementItem\"` en la sesión y adjuntará su URL al campo `item` del movimiento creado.",

        labels: {
            auth: "Autenticación",
            adminRequired: "Requiere una cookie de sesión de Administrador válida (`adminToken`).",
            userRequired: "Requiere una cookie de sesión de Usuario válida (`token`).",
            permissionRequired: "Permiso Requerido:",
            reqBody: "Cuerpo de la Solicitud:",
            responses: "Respuestas:",
            query_params: "Parámetros de Consulta:",
            path_params: "Parámetros de Ruta:",
            success201: "Respuesta Exitosa (201):",
            success200: "Respuesta Exitosa (200):",
            successReverse: "El cuerpo contiene el movimiento original que fue revertido y eliminado con éxito.",
            destinatary: "<strong>string (requerido)</strong> - El `_id` de la Cuenta (Billetera) de destino.",
            description: "<strong>string (requerido)</strong> - Una descripción clara de la transacción para auditoría.",
            type: "<strong>string (requerido)</strong> - Debe ser `\"Depósito\"` o `\"Retiro\"`.",
            value: "<strong>number (requerido)</strong> - El valor monetario del movimiento. Debe ser mayor que cero.",
            order: "<strong>string (opcional)</strong> - El `ObjectId` de una Orden relacionada.",
            page: "number (opcional, por defecto: 1): El número de página a recuperar.",
            limit: "number (opcional, por defecto: 10): El número de movimientos por página.",
            sortBy: "string (opcional, por defecto: 'date'): Campo por el cual ordenar. Opciones válidas: date, description, type, value.",
            sortOrder: "'asc' | 'desc' (opcional, por defecto: 'desc'): Dirección de ordenamiento.",
            filterType: "'Depósito' | 'Retiro' (opcional): Filtrar por tipo de movimiento.",
            search: "string (opcional): Búsqueda insensible a mayúsculas en la descripción del movimiento.",
            filterDestinatary: "string (opcional): Filtrar por un ID de cuenta específico.",
            paramId: "id (string, requerido): El ObjectId de MongoDB del movimiento."
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Libro Contable de Transacciones",
        description: "El Libro Contable de Transacciones es el corazón financiero del sistema de pagos de Prixer. Proporciona un registro completo y auditable de cada evento financiero que afecta la billetera de un artista, garantizando transparencia y precisión tanto para los administradores como para los artistas.",

        businessValueTitle: "Valor Clave para el Negocio",
        feature1: "Transparencia Total",
        feature1Desc: "Cada cambio en el saldo de una billetera queda registrado, proporcionando un historial claro para artistas y administradores.",
        feature2: "Precisión Financiera",
        feature2Desc: "Las operaciones transaccionales evitan la corrupción de datos, asegurando que los saldos de las billeteras sean siempre correctos.",
        feature3: "Pista de Auditoría Completa",
        feature3Desc: "El libro contable sirve como un registro inmutable para auditorías financieras, resolución de disputas e informes históricos.",

        coreProcessesTitle: "Procesos Centrales",
        process1: "Depósitos de Comisiones Automatizados",
        process1Desc: "Cuando el Módulo de Órdenes marca un pedido como 'Finalizado' y 'Pagado', el sistema calcula automáticamente la comisión del artista y crea un registro de 'Depósito' en este libro contable. Esto asegura que los artistas reciban su pago de forma rápida y precisa por cada venta.",
        process2: "Retiros y Pagos",
        process2Desc: "Cuando un artista solicita un pago, un administrador utiliza este módulo para registrar un 'Retiro'. Esto deduce el monto del saldo de su billetera y sirve como el registro oficial de que el pago fue procesado.",
        process3: "Ajustes Manuales y Bonificaciones",
        process3Desc: "Los administradores pueden realizar ajustes manuales, como agregar una bonificación o corregir una transacción pasada. Cada ajuste se registra con una descripción clara para fines de auditoría.",
        process4: "Reversión de una Transacción",
        process4Desc: "Si se comete un error (p. ej., un monto de comisión incorrecto), un administrador puede revertir una transacción. Esta acción elimina el registro original y corrige el saldo de la billetera del artista, manteniendo un historial financiero limpio.",

        viewingHistoryTitle: "Visualización del Historial de Transacciones",
        viewingHistoryDesc: "Tanto los artistas (en su panel personal) como los administradores (en el panel principal) pueden ver el historial completo de transacciones de cualquier billetera. El libro contable proporciona información detallada, filtrable y ordenable para cada transacción, incluyendo:",
        historyPoint1: "La fecha y hora exactas de la transacción.",
        historyPoint2: "Una descripción clara (p. ej., \"Comisión por Orden #12345\").",
        historyPoint3: "El tipo de transacción (Depósito o Retiro).",
        historyPoint4: "El monto monetario.",
        financialIntegrityNote: "<strong>Integridad Financiera:</strong> Para garantizar la precisión, el saldo de la billetera de un artista solo puede cambiarse creando un registro de transacción correspondiente en este libro contable. Esto crea una pista de auditoría inquebrantable para todos los fondos."
    }
};

export const content = { en, es };

export const codeBlocks = {
    createMovementBody: `
{
  "destinatary": "p7gH2sK4jL9dF1aV6bN3mX8z",
  "description": "Commission for Order #12345 - Art: 'Sunset Over Avila'",
  "type": "Depósito",
  "value": 25.50,
  "order": "60d0fe4f5311236168a109ca"
}
`,
    createMovementSuccess: `
{
  "success": true,
  "message": "Movimiento creado y balance actualizado con éxito.",
  "result": {
    "_id": "60d0fe4f5311236168a109cd",
    "date": "2023-10-27T10:00:00.000Z",
    "destinatary": "p7gH2sK4jL9dF1aV6bN3mX8z",
    "description": "Commission for Order #12345 - Art: 'Sunset Over Avila'",
    "type": "Depósito",
    "value": 25.5,
    "order": "60d0fe4f5311236168a109ca",
    "createdOn": "2023-10-27T10:00:00.000Z",
    "createdBy": "admin_username",
    "item": {
      "url": "https://your-bucket.digitaloceanspaces.com/optional-file.pdf"
    }
  }
}
`,
    createMovementError400: `
{
  "success": false,
  "message": "Faltan campos requeridos: destinatary, description, type, y value son obligatorios."
}
`,
    readByAccountBody: `
{
  "_id": "p7gH2sK4jL9dF1aV6bN3mX8z" // The _id of the Account (Wallet)
}
`,
    readByAccountSuccess: `
{
  "success": true,
  "message": "Movimientos encontrados.",
  "result": [
    {
      "_id": "60d0fe4f5311236168a109cd",
      "date": "2023-10-27T10:00:00.000Z",
      "destinatary": "p7gH2sK4jL9dF1aV6bN3mX8z",
      "description": "Commission for Order #12345",
      "type": "Depósito",
      "value": 25.5,
      ...
    }
  ]
}
`,
    readAllSuccess: `
{
  "success": true,
  "message": "Movimientos recuperados.",
  "result": {
    "data": [
      {
        "_id": "60d0fe4f5311236168a109cd",
        "date": "2023-10-27T10:00:00.000Z",
        "description": "Commission for Order #12345",
        "type": "Depósito",
        "value": 25.5,
        ...
      }
    ],
    "totalCount": 150
  }
}
`,
    reverseMovementSuccess: `
{
  "success": true,
  "message": "Movimiento revertido y eliminado con éxito.",
  "result": {
    "_id": "60d0fe4f5311236168a109cd",
    "date": "2023-10-27T10:00:00.000Z",
    "destinatary": "p7gH2sK4jL9dF1aV6bN3mX8z",
    "description": "Commission for Order #12345",
    "type": "Depósito",
    "value": 25.5,
    ...
  }
}
`,
    error403: `
{
    "success": false,
    "message": "No tienes permiso para realizar esta acción."
}
`,
    error404: `
{
    "success": false,
    "message": "Movimiento no encontrado."
}
`
};