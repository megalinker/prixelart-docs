// This file holds all the translatable content for the ApiAccounts page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Accounts (Wallets)",
        description: "The Accounts API provides endpoints for creating and managing user wallets. These wallets are used to track balances for Prixers, which are affected by commissions from sales and withdrawals.",
        interchangeableNote: "<strong>Note:</strong> The term \"Account\" and \"Wallet\" are used interchangeably in the codebase and refer to the same concept of a user's balance store.",

        dataModelTitle: "Data Model",
        dataModelDesc: "The `Account` object has the following structure:",

        createAccountTitle: "Create and Assign Account",
        createAccountDesc: "Creates a new wallet and assigns it to a user specified by their email address. This operation is transactional; if either the wallet creation or the user assignment fails, the entire operation is rolled back.",

        checkBalanceAdminTitle: "Check Balance (Admin)",
        checkBalanceAdminDesc: "Allows an administrator to check the balance of any wallet by its unique ID.",

        checkBalanceUserTitle: "Check My Balance (User)",
        checkBalanceUserDesc: "Allows an authenticated user (e.g., a Prixer) to check the balance of their own wallet.",
        securityVulnerabilityNote: "<strong>Security Vulnerability:</strong> The current implementation of this endpoint does not validate that the authenticated user is the owner of the requested account ID. This means any logged-in user can view the balance of any other user's wallet if they can guess the 24-character account ID. This should be fixed by adding an ownership check in the `checkBalance` controller.",

        readAllTitle: "Read All Accounts",
        readAllDesc: "Retrieves a list of all wallet accounts in the system.",
        postForGetNote: "This endpoint uses the `POST` method for an action that retrieves data. For RESTful consistency, this should ideally be a `GET` request.",

        labels: {
            auth: "Authentication",
            adminRequired: "Admin session required.",
            userRequired: "User session required.",
            permissionRequired: "Permission Required",
            reqBody: "Request Body",
            responses: "Responses",
            urlParams: "URL Parameters",
            paramId: "<code>id</code> (string, required): The 24-character unique ID of the wallet.",
            paramUserId: "<code>id</code> (string, required): The 24-character unique ID of the user's wallet.",
            success201: "Success (201 Created):",
            success200: "Success (200 OK):",
            error400: "Error (400 Bad Request):",
            error400Desc: "Occurs if the user with the specified email does not exist, or if the email is missing from the request.",
            error404: "Error (404 Not Found):",
            tableField: "Field",
            tableType: "Type",
            tableDesc: "Description",
            emailDesc: "<strong>Required.</strong> The email of the user to whom the wallet will be assigned.",
            balanceDesc: "<em>Optional.</em> The initial balance for the wallet. Defaults to <code>0</code> if not provided."
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Prixer Wallets",
        description: "The Prixer Wallet module is the financial hub for our artists. It provides a secure and transparent way to track all earnings from sales commissions, manage balances, and process payouts. This system ensures that artists are compensated accurately and on time for their work.",

        keyFeaturesTitle: "Key Features",
        feature1Title: "Digital Wallet for Each Artist",
        feature1Desc: "Every approved artist (Prixer) is assigned a unique digital wallet. This wallet securely holds their current earnings balance.",
        feature2Title: "Automated Commission Deposits",
        feature2Desc: "When an order is completed, the system automatically calculates the commission and deposits it into the artist's wallet, ensuring accuracy and eliminating manual work.",
        feature3Title: "Complete and Transparent Transaction History",
        feature3Desc: "Every financial event is recorded as a 'Movement'. This provides a clear, auditable history for both administrators and artists, showing every deposit (e.g., 'Commission for Order #12345') and withdrawal (e.g., 'Payout to bank account'). This history is managed via the Movements API.",
        feature4Title: "Centralized Balance Management",
        feature4Desc: "Administrators can view any artist's balance and transaction history from the admin panel, allowing them to provide support, process withdrawals, and make manual adjustments.",

        workflowTitle: "Operational Workflow",
        workflowAlert: "The entire wallet lifecycle, from creation to payout, is managed through the admin panel.",
        workflowStep1: "<strong>Wallet Creation:</strong> An admin creates a new, empty wallet for an artist during the onboarding process.",
        workflowStep2: "<strong>Earning Commissions:</strong> As the artist's work sells and orders are marked as 'Finished', commissions are automatically added to their wallet balance.",
        workflowStep3: "<strong>Viewing Balances:</strong> Both the artist (in their profile) and admins can monitor the wallet's balance and transaction history at any time.",
        workflowStep4: "<strong>Processing Payouts:</strong> When an artist requests a withdrawal, an admin processes the payout, which is recorded as a 'Withdrawal' movement, and the wallet balance is updated accordingly."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Cuentas (Billeteras)",
        description: "La API de Cuentas proporciona endpoints para crear y gestionar las billeteras de los usuarios. Estas billeteras se utilizan para rastrear los saldos de los Prixers, que se ven afectados por las comisiones de las ventas y los retiros.",
        interchangeableNote: "<strong>Nota:</strong> Los términos \"Cuenta\" (Account) y \"Billetera\" (Wallet) se usan indistintamente en el código base y se refieren al mismo concepto de un almacén de saldo para el usuario.",

        dataModelTitle: "Modelo de Datos",
        dataModelDesc: "El objeto `Account` tiene la siguiente estructura:",

        createAccountTitle: "Crear y Asignar Cuenta",
        createAccountDesc: "Crea una nueva billetera y la asigna a un usuario especificado por su dirección de correo electrónico. Esta operación es transaccional; si falla la creación de la billetera o la asignación al usuario, toda la operación se revierte.",

        checkBalanceAdminTitle: "Consultar Saldo (Admin)",
        checkBalanceAdminDesc: "Permite a un administrador consultar el saldo de cualquier billetera por su ID único.",

        checkBalanceUserTitle: "Consultar Mi Saldo (Usuario)",
        checkBalanceUserDesc: "Permite a un usuario autenticado (p. ej., un Prixer) consultar el saldo de su propia billetera.",
        securityVulnerabilityNote: "<strong>Vulnerabilidad de Seguridad:</strong> La implementación actual de este endpoint no valida que el usuario autenticado sea el propietario del ID de la cuenta solicitada. Esto significa que cualquier usuario que haya iniciado sesión puede ver el saldo de la billetera de otro usuario si puede adivinar el ID de la cuenta de 24 caracteres. Esto debería corregirse añadiendo una verificación de propiedad en el controlador `checkBalance`.",

        readAllTitle: "Leer Todas las Cuentas",
        readAllDesc: "Recupera una lista de todas las cuentas de billetera en el sistema.",
        postForGetNote: "Este endpoint utiliza el método `POST` para una acción que recupera datos. Por consistencia RESTful, idealmente debería ser una solicitud `GET`.",

        labels: {
            auth: "Autenticación",
            adminRequired: "Se requiere sesión de administrador.",
            userRequired: "Se requiere sesión de usuario.",
            permissionRequired: "Permiso Requerido",
            reqBody: "Cuerpo de la Solicitud",
            responses: "Respuestas",
            urlParams: "Parámetros de URL",
            paramId: "<code>id</code> (string, requerido): El ID único de 24 caracteres de la billetera.",
            paramUserId: "<code>id</code> (string, requerido): El ID único de 24 caracteres de la billetera del usuario.",
            success201: "Éxito (201 Creado):",
            success200: "Éxito (200 OK):",
            error400: "Error (400 Solicitud Incorrecta):",
            error400Desc: "Ocurre si el usuario con el correo electrónico especificado no existe, o si falta el correo en la solicitud.",
            error404: "Error (404 No Encontrado):",
            tableField: "Campo",
            tableType: "Tipo",
            tableDesc: "Descripción",
            emailDesc: "<strong>Requerido.</strong> El correo electrónico del usuario al que se le asignará la billetera.",
            balanceDesc: "<em>Opcional.</em> El saldo inicial para la billetera. Por defecto es <code>0</code> si no se proporciona."
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Billeteras de Prixers",
        description: "El módulo de Billetera de Prixer es el centro financiero para nuestros artistas. Proporciona una forma segura y transparente de rastrear todas las ganancias de las comisiones por ventas, gestionar saldos y procesar pagos. Este sistema asegura que los artistas sean compensados de manera precisa y puntual por su trabajo.",

        keyFeaturesTitle: "Características Clave",
        feature1Title: "Billetera Digital para Cada Artista",
        feature1Desc: "A cada artista aprobado (Prixer) se le asigna una billetera digital única. Esta billetera almacena de forma segura su saldo de ganancias actual.",
        feature2Title: "Depósitos de Comisiones Automatizados",
        feature2Desc: "Cuando se completa un pedido, el sistema calcula automáticamente la comisión y la deposita en la billetera del artista, garantizando la precisión y eliminando el trabajo manual.",
        feature3Title: "Historial de Transacciones Completo y Transparente",
        feature3Desc: "Cada evento financiero se registra como un 'Movimiento'. Esto proporciona un historial claro y auditable tanto para los administradores como para los artistas, mostrando cada depósito (p. ej., 'Comisión por Orden #12345') y retiro (p. ej., 'Pago a cuenta bancaria'). Este historial se gestiona a través de la API de Movimientos.",
        feature4Title: "Gestión Centralizada de Saldos",
        feature4Desc: "Los administradores pueden ver el saldo y el historial de transacciones de cualquier artista desde el panel de administración, lo que les permite brindar soporte, procesar retiros y realizar ajustes manuales.",

        workflowTitle: "Flujo de Trabajo Operativo",
        workflowAlert: "Todo el ciclo de vida de la billetera, desde la creación hasta el pago, se gestiona a través del panel de administración.",
        workflowStep1: "<strong>Creación de la Billetera:</strong> Un administrador crea una billetera nueva y vacía para un artista durante el proceso de incorporación.",
        workflowStep2: "<strong>Ganancia de Comisiones:</strong> A medida que el trabajo del artista se vende y los pedidos se marcan como 'Finalizados', las comisiones se agregan automáticamente al saldo de su billetera.",
        workflowStep3: "<strong>Visualización de Saldos:</strong> Tanto el artista (en su perfil) como los administradores pueden monitorear el saldo y el historial de transacciones de la billetera en cualquier momento.",
        workflowStep4: "<strong>Procesamiento de Pagos:</strong> Cuando un artista solicita un retiro, un administrador procesa el pago, que se registra como un movimiento de 'Retiro', y el saldo de la billetera se actualiza en consecuencia."
    }
};

export const content = { en, es };

export const codeBlocks = {
    accountModel: `
{
  "_id": "string",      // 24-character unique ID generated by nanoid
  "balance": "number"   // The current balance of the wallet
}
`,
    createAccountBody: `
{
  "email": "prixer.user@example.com",
  "balance": 50.00
}
`,
    createAccountSuccess: `
{
  "success": true,
  "message": "Wallet creada y asignada al usuario exitosamente.",
  "result": {
    "_id": "a1b2c3d4e5f6a1b2c3d4e5f6",
    "balance": 50
  }
}
`,
    createAccountError: `
{
  "success": false,
  "message": "Error en la transacción: No se encontró ningún usuario con el email: non.existent@example.com"
}
`,
    checkBalanceSuccess: `
{
  "success": true,
  "message": "Wallet encontrada. Balance: 150.75",
  "result": {
    "_id": "a1b2c3d4e5f6a1b2c3d4e5f6",
    "balance": 150.75
  }
}
`,
    checkBalanceError: `
{
  "success": false,
  "message": "Wallet no encontrada."
}
`,
    readAllSuccess: `
{
  "success": true,
  "message": "Accounts found.",
  "result": [
    {
      "_id": "a1b2c3d4e5f6a1b2c3d4e5f6",
      "balance": 150.75
    },
    {
      "_id": "b2c3d4e5f6a1b2c3d4e5f6a1",
      "balance": 0
    }
  ]
}
`
};