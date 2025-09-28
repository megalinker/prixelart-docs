//--- File: src/pages/Guides/GuidePrixerWallet.content.ts ---

// This file holds all the translatable content for the GuidePrixerWallet page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Guide: Managing a Prixer's Wallet",
        description: "This guide explains the complete workflow for managing a Prixer's earnings, from the creation of their digital wallet to the automated processing of sales commissions. This system is built upon three core modules: **Users**, **Accounts**, and **Movements**.",
        coreConceptsTitle: "Core Concepts & Relationships",
        coreConceptsDesc: "Understanding the relationship between these three collections is crucial. The system is designed to ensure data integrity and provide a clear, auditable trail of all financial transactions.",
        userRoleTitle: "User (with Prixer role)",
        userRoleDesc: "Represents the artist. The User document holds a reference to their unique Account ID in the `account` field.",
        accountTitle: "Account (Wallet)",
        accountDesc: "Represents the Prixer's digital wallet. It contains a single, critical field: `balance`. Each Prixer has exactly one Account.",
        movementTitle: "Movement (Transaction)",
        movementDesc: "Represents a single transaction record, such as a commission deposit, a manual adjustment, or a withdrawal. Every change to an Account's balance MUST be accompanied by a corresponding Movement document. The `destinatary` field holds the Account ID.",
        criticalNote: "<strong>Critical:</strong> The `balance` in the Account collection should never be modified directly. All balance changes are handled by service functions that create a Movement and update the balance within a single, atomic database transaction.",
        workflowTitle: "The Complete Workflow",
        step1Title: "Step 1: Creating and Assigning a Wallet",
        step1Desc: "When a user becomes a Prixer, an administrator must create a wallet for them. This is a one-time setup action. The `createAndAssignAccount` service function handles this in a single transaction.",
        step2Title: "Step 2: Automated Commission Processing",
        step2Desc: "This is the core automated part of the system. This logic is triggered when an order reaches a final, paid state. This process is supported by both the current `orders` collection and the legacy `orderArchive` collection to ensure all sales are accounted for.",
        step3Title: "Step 3: Manual & Corrective Movements",
        step3Desc: "Administrators can make manual adjustments for payouts, bonuses, or corrections. Every manual change creates a `Movement` record for auditing purposes.",
        reversingTitle: "Reversing a Movement (Error Correction):",
        reversingDesc: "If a movement was created in error, it can be reversed. The `reverseMovement` service function performs a transaction that **deletes the original movement** and **atomically reverses the balance change**. For example, reversing a `Depósito` of $50 will decrease the balance by $50.",
        step4Title: "Step 4: Viewing Wallet History",
        step4Desc: "Both the Prixer and administrators can view a complete history of all transactions for a specific account by querying the `movements` collection with a given `destinatary` (Account ID).",
        endpointLabel: "Endpoint:"
    },
    // --- Business Content ---
    business: {
        title: "Business Workflow: Managing Artist Wallets",
        description: "This guide outlines the business process for managing artist (Prixer) earnings. The platform includes a secure, automated system to ensure artists are paid accurately and transparently for their sales.",
        keyBenefitsTitle: "Key Benefits of the Wallet System",
        benefitAccuracy: "Accuracy: Automated commission calculations eliminate manual errors.",
        benefitEfficiency: "Efficiency: Payments are processed instantly when orders are finalized, reducing administrative overhead.",
        benefitTransparency: "Transparency: A complete, unchangeable transaction history is available to both admins and artists, building trust.",
        benefitAuditability: "Auditability: Every financial event is recorded, providing a clear and reliable ledger for accounting and reporting.",
        lifecycleTitle: "The Artist Payment Lifecycle",
        phase1: "1. Onboarding",
        action1: "Create & Assign Wallet",
        role1: "An administrator performs a one-time action in the admin panel to activate the artist's wallet.",
        outcome1: "The artist is now able to receive earnings from sales.",
        phase2: "2. Commerce",
        action2: "An Artwork is Sold",
        role2: "A customer purchases a product featuring the artist's work. The order is processed by the production team.",
        outcome2: "An order is created and moves through the production stages.",
        phase3: "3. Automation",
        action3: "Commission is Paid",
        role3: "When the order is marked as 'Finished' and 'Paid', the system automatically calculates the commission and deposits it into the artist's wallet.",
        outcome3: "The artist's wallet balance increases instantly and a transaction record is created.",
        phase4: "4. Administration",
        action4: "Withdrawals & Adjustments",
        role4: "An administrator processes a withdrawal request for the artist or adds a manual deposit (e.g., a bonus).",
        outcome4: "The artist's wallet balance is updated, and another transaction record is created for the ledger.",
        transparencyTitle: "Transparency and Reporting",
        transparencyDesc: "Both the artist (through their personal dashboard) and administrators (through the admin panel) have access to the complete, itemized transaction history for the wallet. This ledger shows every deposit and withdrawal, the date it occurred, and a description (like which order the commission came from), ensuring total transparency for all parties."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Guía: Gestionando la Billetera de un Prixer",
        description: "Esta guía explica el flujo de trabajo completo para gestionar las ganancias de un Prixer, desde la creación de su billetera digital hasta el procesamiento automatizado de las comisiones por ventas. Este sistema se basa en tres módulos principales: **Usuarios**, **Cuentas** y **Movimientos**.",
        coreConceptsTitle: "Conceptos Clave y Relaciones",
        coreConceptsDesc: "Entender la relación entre estas tres colecciones es crucial. El sistema está diseñado para garantizar la integridad de los datos y proporcionar un rastro claro y auditable de todas las transacciones financieras.",
        userRoleTitle: "Usuario (con rol de Prixer)",
        userRoleDesc: "Representa al artista. El documento de Usuario contiene una referencia al ID único de su Cuenta en el campo `account`.",
        accountTitle: "Cuenta (Billetera)",
        accountDesc: "Representa la billetera digital del Prixer. Contiene un único campo crítico: `balance`. Cada Prixer tiene exactamente una Cuenta.",
        movementTitle: "Movimiento (Transacción)",
        movementDesc: "Representa un único registro de transacción, como un depósito de comisión, un ajuste manual o un retiro. Cada cambio en el saldo de una Cuenta DEBE ir acompañado de un documento de Movimiento correspondiente. El campo `destinatary` contiene el ID de la Cuenta.",
        criticalNote: "<strong>Crítico:</strong> El `balance` en la colección de Cuentas nunca debe modificarse directamente. Todos los cambios de saldo son manejados por funciones de servicio que crean un Movimiento y actualizan el saldo dentro de una única transacción de base de datos atómica.",
        workflowTitle: "El Flujo de Trabajo Completo",
        step1Title: "Paso 1: Creación y Asignación de una Billetera",
        step1Desc: "Cuando un usuario se convierte en Prixer, un administrador debe crear una billetera para él. Esta es una acción de configuración única. La función de servicio `createAndAssignAccount` maneja esto en una sola transacción.",
        step2Title: "Paso 2: Procesamiento Automatizado de Comisiones",
        step2Desc: "Esta es la parte central automatizada del sistema. Esta lógica se activa cuando una orden alcanza un estado final y pagado. Este proceso es compatible tanto con la colección actual de `orders` como con la colección legada `orderArchive` para garantizar que todas las ventas se contabilicen.",
        step3Title: "Paso 3: Movimientos Manuales y Correctivos",
        step3Desc: "Los administradores pueden realizar ajustes manuales para pagos, bonificaciones o correcciones. Cada cambio manual crea un registro de `Movement` para fines de auditoría.",
        reversingTitle: "Reversión de un Movimiento (Corrección de Errores):",
        reversingDesc: "Si se creó un movimiento por error, se puede revertir. La función de servicio `reverseMovement` realiza una transacción que **elimina el movimiento original** y **revierte atómicamente el cambio de saldo**. Por ejemplo, revertir un `Depósito` de $50 disminuirá el saldo en $50.",
        step4Title: "Paso 4: Visualización del Historial de la Billetera",
        step4Desc: "Tanto el Prixer como los administradores pueden ver un historial completo de todas las transacciones para una cuenta específica consultando la colección de `movements` con un `destinatary` (ID de Cuenta) dado.",
        endpointLabel: "Endpoint:"
    },
    // --- Business Content ---
    business: {
        title: "Flujo de Trabajo de Negocio: Gestionando Billeteras de Artistas",
        description: "Esta guía describe el proceso de negocio para gestionar las ganancias de los artistas (Prixers). La plataforma incluye un sistema seguro y automatizado para garantizar que los artistas reciban pagos precisos y transparentes por sus ventas.",
        keyBenefitsTitle: "Beneficios Clave del Sistema de Billeteras",
        benefitAccuracy: "Precisión: Los cálculos automatizados de comisiones eliminan los errores manuales.",
        benefitEfficiency: "Eficiencia: Los pagos se procesan instantáneamente cuando se finalizan las órdenes, reduciendo la carga administrativa.",
        benefitTransparency: "Transparencia: Un historial de transacciones completo e inmutable está disponible tanto para administradores como para artistas, construyendo confianza.",
        benefitAuditability: "Auditabilidad: Cada evento financiero se registra, proporcionando un libro contable claro y fiable para la contabilidad y los informes.",
        lifecycleTitle: "El Ciclo de Vida del Pago al Artista",
        phase1: "1. Incorporación",
        action1: "Crear y Asignar Billetera",
        role1: "Un administrador realiza una acción única en el panel de administración para activar la billetera del artista.",
        outcome1: "El artista ahora puede recibir ganancias de las ventas.",
        phase2: "2. Comercio",
        action2: "Se Vende una Obra de Arte",
        role2: "Un cliente compra un producto con la obra del artista. La orden es procesada por el equipo de producción.",
        outcome2: "Se crea una orden y avanza a través de las etapas de producción.",
        phase3: "3. Automatización",
        action3: "Se Paga la Comisión",
        role3: "Cuando la orden se marca como 'Finalizada' y 'Pagada', el sistema calcula automáticamente la comisión y la deposita en la billetera del artista.",
        outcome3: "El saldo de la billetera del artista aumenta instantáneamente y se crea un registro de transacción.",
        phase4: "4. Administración",
        action4: "Retiros y Ajustes",
        role4: "Un administrador procesa una solicitud de retiro para el artista o añade un depósito manual (p. ej., un bono).",
        outcome4: "El saldo de la billetera del artista se actualiza y se crea otro registro de transacción para el libro contable.",
        transparencyTitle: "Transparencia e Informes",
        transparencyDesc: "Tanto el artista (a través de su panel personal) como los administradores (a través del panel de administración) tienen acceso al historial completo y detallado de transacciones de la billetera. Este libro contable muestra cada depósito y retiro, la fecha en que ocurrió y una descripción (como de qué orden provino la comisión), garantizando una transparencia total para todas las partes."
    }
};

export const content = { en, es };

export const codeBlocks = {
    relationshipDiagram: `
[ User (Prixer) ]
      │
      │ 1..1 (has one)
      ▼
[ Account (Wallet) ] ◄───┐ 1..* (has many)
      │                   │
      │                   │
      └───────────────────► [ Movement ]
                            (Transaction)
`,
    createAccountRequest: `
POST /account/create
Content-Type: application/json

{
  "email": "prixer-artist@example.com",
  "balance": 0 
}
`,
    createAccountResponse: `
{
  "success": true,
  "message": "Wallet creada y asignada al usuario exitosamente.",
  "result": {
    "_id": "aBcDeFgHiJkLmNoPqRsTuVwX", // This is the new Account ID
    "balance": 0
  }
}
// The User document for 'prixer-artist@example.com' is now updated
// with "account": "aBcDeFgHiJkLmNoPqRsTuVwX"
`,
    commissionWorkflow: `
// 1. An order is marked with a final status. This triggers a service function.
//    - New Orders: Status is "Finished" & Payment Status is "Paid".
//      (Triggers 'updateOrderAndProcessCommissions' in orderService.ts)
//    - Legacy Orders: Status is "Concretado".
//      (Triggers 'updateOrder' in orderArchiveService.ts)

// 2. The service function calculates the commission for each art piece in the order.
//    - It checks for a custom commission rate on the 'Art' document.
//    - If no custom rate exists, it defaults to 10%.
//    (e.g., line.subtotal * (art.commission || 10) / 100)

// 3. The service function creates a 'Movement' document.
const commissionMovement: Movement = {
  date: new Date(),
  destinatary: "prixer_account_id_fetched_from_user", // This is the Account._id
  description: "Comisión por orden #12345 - Arte: Sunset Over Avila",
  type: "Depósito",
  value: 4.50, // The calculated commission amount
  order: "order_object_id",
  createdBy: "admin_username"
};

// 4. This operation is performed inside a MongoDB Transaction:
//    - The Movement document is inserted into the 'movements' collection.
//    - The 'balance' in the Prixer's 'account' document is atomically updated:
//      db.account.updateOne({ _id: "..." }, { $inc: { balance: 4.50 } })
//    - The Order document is marked as 'commissionsProcessed: true'.

// If any step fails, the entire transaction is rolled back, ensuring data consistency.
`,
    createMovementRequest: `
POST /movement/create
Content-Type: application/json

{
  "destinatary": "aBcDeFgHiJkLmNoPqRsTuVwX", // The Prixer's Account ID
  "description": "Ajuste manual de balance por bono",
  "type": "Depósito",
  "value": 50.00
}
`,
    reverseMovementRequest: `
PUT /movement/reverse/:movementId

// Example: PUT /movement/reverse/mov_id_1
// No request body is needed.
`,
    reverseMovementResponse: `
{
  "success": true,
  "message": "Movimiento revertido y eliminado con éxito.",
  "result": {
    // The original movement document that was deleted
    "_id": "mov_id_1",
    "date": "2023-10-27T...",
    "destinatary": "aBcDeFgHiJkLmNoPqRsTuVwX",
    "description": "Comisión por orden #12345 - Arte: Sunset Over Avila",
    "type": "Depósito",
    "value": 4.50,
    ...
  }
}
// The associated account balance is atomically decreased by 4.50.
`,
    readMovementsResponse: `
{
  "success": true,
  "message": "Movimientos recuperados.",
  "result": {
    "data": [
      {
        "_id": "mov_id_1",
        "date": "2023-10-27T...",
        "destinatary": "aBcDeFgHiJkLmNoPqRsTuVwX",
        "description": "Comisión por orden #12345 - Arte: Sunset Over Avila",
        "type": "Depósito",
        "value": 4.50,
        ...
      },
      {
        "_id": "mov_id_2",
        "date": "2023-10-28T...",
        "destinatary": "aBcDeFgHiJkLmNoPqRsTuVwX",
        "description": "Retiro de fondos a cuenta bancaria",
        "type": "Retiro",
        "value": 100.00,
        ...
      }
    ],
    "totalCount": 2
  }
}
`
};