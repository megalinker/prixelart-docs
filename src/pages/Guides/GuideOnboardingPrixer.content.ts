//--- File: src/pages/Guides/GuideOnboardingPrixer.content.ts ---

// This file holds all the translatable content for the GuideOnboardingPrixer page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Advanced Guide: Onboarding a New Prixer",
        description: "This guide details the complete, multi-step workflow for bringing a new artist or creator (a \"Prixer\") onto the platform. The process involves creating a base user account, promoting it, populating the detailed Prixer profile, and finally, setting up their financial wallet.",
        keyConcept: "<strong>Key Concept:</strong> In Prixelart, a \"Prixer\" is not a separate entity but an extension of a core `User`. The `prixer` object is embedded within the `User` document in the `users` collection. This creates a tight, logical link between a person's login credentials and their artist profile.",
        
        onboardingFlowsTitle: "The Onboarding Flows",
        onboardingFlowsDesc: "There are two primary, valid sequences for onboarding a Prixer. The choice depends on whether the process is driven by an administrator or by the user themselves after registration.",
        
        flowATitle: "Flow A: Admin-Led Onboarding",
        flowADesc: "In this flow, an administrator performs all steps from the admin panel. This is the most common workflow.",
        flowAStep1Title: "Step 1: Create a Base User Account",
        flowAStep1Desc: "Everything starts with a standard `User` account. All actions in this flow require an authenticated Admin.",
        flowAStep2Title: "Step 2: Promote the User to a Prixer",
        flowAStep2Desc: "This step adds a default `prixer` sub-document to the user's record, enabling artist capabilities.",
        flowAStep3Title: "Step 3: Update the Prixer Profile",
        flowAStep3Desc: "Now that the `prixer` sub-document exists, the admin can populate it with the artist's details.",
        flowAStep3Alert: "<strong>Updating Avatar:</strong> If an avatar needs to be set, it must be uploaded via the TUS client first. The final URL can then be included in the `avatar` field of the request body.",
        flowAStep4Title: "Step 4: Create and Assign a Wallet",
        flowAStep4Desc: "The final step is creating a wallet in the `account` collection and linking it to the `User` document. This is a transactional operation.",

        flowBTitle: "Flow B: User-Led Registration",
        flowBDesc: "In this flow, a user registers and then completes their own artist profile. An admin only needs to create the wallet.",
        flowBStep1Title: "Step 1: Create a Base User Account",
        flowBStep1Desc: "This step is the same as the admin-led flow, often done via a public registration form.",
        flowBStep2Title: "Step 2: User Creates Their Prixer Profile",
        flowBStep2Desc: "The newly registered user logs in and navigates to a \"Become a Prixer\" page. This endpoint will fail if the user has already been promoted by an admin.",
        flowBStep2Alert: "<strong>File Upload:</strong> The avatar image must be uploaded first using the TUS client. The server then retrieves the final URL from the session to populate the `avatar` field.",
        flowBStep3Title: "Step 3: Admin Creates and Assigns a Wallet",
        flowBStep3Desc: "Same as Step 4 in the Admin-Led flow. An admin must manually create the wallet for the new Prixer.",

        finalResultTitle: "Final Result: The Complete User Document",
        finalResultDesc: "After completing either flow, the final `User` document in the database will contain the embedded `prixer` profile and a reference to their `account` (wallet), looking something like this:",

        labels: {
            apiEndpoint: "API Endpoint:",
            adminPermission: "Admin Permission Required:",
            authRequired: "Authentication Required:",
            reqBody: "Request Body:",
            successResponse: "Successful Response:",
            reqBodyMultipart: "Request Body (multipart/form-data):",
            userAuth: "This endpoint must be called by the user themselves (authenticated with their `token` cookie)."
        }
    },
    // --- Business Content ---
    business: {
        title: "Workflow: Onboarding a New Artist",
        description: "This guide outlines the standard operating procedure for bringing a new artist (a \"Prixer\") onto the platform. Following these steps ensures that the artist is fully set up to upload their art, be featured in the gallery, and receive payments for their sales.",
        keyConcept: "<strong>Key Concept:</strong> An \"Artist\" account is a special type of User account. This means every artist has standard user features (like a login) plus a dedicated public profile and a digital wallet for their earnings.",
        
        processTitle: "The Onboarding Process",
        processDesc: "This process is typically handled by an administrator in the admin panel.",

        step1Title: "Step 1: Create the User's Basic Account",
        step1Desc: "The first step is to create a basic user account for the artist. This account will hold their name, email address, and password for logging into the platform. This is the foundation upon which their artist profile will be built.",
        step2Title: "Step 2: Enable Artist Features",
        step2Desc: "Once the basic account exists, an administrator must \"promote\" it to an artist account. This is like flipping a switch in the admin panel that unlocks special features, most importantly the ability to have a public artist profile and upload artwork.",
        step3Title: "Step 3: Fill Out the Artist's Public Profile",
        step3Desc: "With artist features enabled, the public profile can be completed. This can be done by an administrator, or the artist can log in and do it themselves. This includes:",
        step3Item1: "Uploading a profile picture (avatar).",
        step3Item2: "Writing a biography and description.",
        step3Item3: "Adding their artistic specialties (e.g., Photography, Painting).",
        step3Item4: "Linking to their social media accounts.",
        step4Title: "Step 4: Set Up Their Wallet",
        step4Desc: "This is the final and most important step for an administrator. To ensure the artist can be paid for their sales, a digital wallet must be created and linked to their account. This is a one-time action that prepares their account to receive commission payments automatically.",

        outcomeTitle: "Final Outcome",
        outcomeDesc: "After completing all four steps, the artist is fully onboarded. They will have a public profile visible in the gallery, the ability to upload and manage their artwork, and a wallet ready to receive earnings from every sale."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Guía Avanzada: Incorporando a un Nuevo Prixer",
        description: "Esta guía detalla el flujo de trabajo completo y de múltiples pasos para incorporar a un nuevo artista o creador (un \"Prixer\") a la plataforma. El proceso implica crear una cuenta de usuario base, promoverla, completar el perfil detallado del Prixer y, finalmente, configurar su billetera financiera.",
        keyConcept: "<strong>Concepto Clave:</strong> En Prixelart, un \"Prixer\" no es una entidad separada, sino una extensión de un `User` central. El objeto `prixer` está incrustado dentro del documento `User` en la colección `users`. Esto crea un vínculo lógico y estrecho entre las credenciales de inicio de sesión de una persona y su perfil de artista.",
        
        onboardingFlowsTitle: "Los Flujos de Incorporación",
        onboardingFlowsDesc: "Existen dos secuencias principales y válidas para incorporar a un Prixer. La elección depende de si el proceso es impulsado por un administrador o por el propio usuario después de registrarse.",
        
        flowATitle: "Flujo A: Incorporación Dirigida por el Administrador",
        flowADesc: "En este flujo, un administrador realiza todos los pasos desde el panel de administración. Este es el flujo de trabajo más común.",
        flowAStep1Title: "Paso 1: Crear una Cuenta de Usuario Base",
        flowAStep1Desc: "Todo comienza con una cuenta de `User` estándar. Todas las acciones en este flujo requieren un Administrador autenticado.",
        flowAStep2Title: "Paso 2: Promover al Usuario a Prixer",
        flowAStep2Desc: "Este paso agrega un sub-documento `prixer` por defecto al registro del usuario, habilitando las capacidades de artista.",
        flowAStep3Title: "Paso 3: Actualizar el Perfil del Prixer",
        flowAStep3Desc: "Ahora que el sub-documento `prixer` existe, el administrador puede completarlo con los detalles del artista.",
        flowAStep3Alert: "<strong>Actualizar Avatar:</strong> Si se necesita establecer un avatar, primero debe subirse a través del cliente TUS. La URL final puede incluirse en el campo `avatar` del cuerpo de la solicitud.",
        flowAStep4Title: "Paso 4: Crear y Asignar una Billetera",
        flowAStep4Desc: "El paso final es crear una billetera en la colección `account` y vincularla al documento `User`. Esta es una operación transaccional.",

        flowBTitle: "Flujo B: Registro Dirigido por el Usuario",
        flowBDesc: "En este flujo, un usuario se registra y luego completa su propio perfil de artista. Un administrador solo necesita crear la billetera.",
        flowBStep1Title: "Paso 1: Crear una Cuenta de Usuario Base",
        flowBStep1Desc: "Este paso es el mismo que en el flujo dirigido por el administrador, a menudo realizado a través de un formulario de registro público.",
        flowBStep2Title: "Paso 2: El Usuario Crea su Perfil de Prixer",
        flowBStep2Desc: "El usuario recién registrado inicia sesión y navega a una página de \"Conviértete en Prixer\". Este endpoint fallará si el usuario ya ha sido promovido por un administrador.",
        flowBStep2Alert: "<strong>Carga de Archivo:</strong> La imagen del avatar debe subirse primero usando el cliente TUS. El servidor luego recupera la URL final de la sesión para completar el campo `avatar`.",
        flowBStep3Title: "Paso 3: El Administrador Crea y Asigna una Billetera",
        flowBStep3Desc: "Igual que el Paso 4 en el flujo dirigido por el administrador. Un administrador debe crear manualmente la billetera para el nuevo Prixer.",

        finalResultTitle: "Resultado Final: El Documento de Usuario Completo",
        finalResultDesc: "Después de completar cualquiera de los flujos, el documento `User` final en la base de datos contendrá el perfil `prixer` incrustado y una referencia a su `account` (billetera), luciendo algo así:",

        labels: {
            apiEndpoint: "Endpoint de la API:",
            adminPermission: "Permiso de Administrador Requerido:",
            authRequired: "Autenticación Requerida:",
            reqBody: "Cuerpo de la Solicitud:",
            successResponse: "Respuesta Exitosa:",
            reqBodyMultipart: "Cuerpo de la Solicitud (multipart/form-data):",
            userAuth: "Este endpoint debe ser llamado por el propio usuario (autenticado con su cookie `token`)."
        }
    },
    // --- Business Content ---
    business: {
        title: "Flujo de Trabajo: Incorporando a un Nuevo Artista",
        description: "Esta guía describe el procedimiento operativo estándar para incorporar a un nuevo artista (un \"Prixer\") a la plataforma. Seguir estos pasos asegura que el artista esté completamente configurado para subir su arte, ser destacado en la galería y recibir pagos por sus ventas.",
        keyConcept: "<strong>Concepto Clave:</strong> Una cuenta de \"Artista\" es un tipo especial de cuenta de Usuario. Esto significa que cada artista tiene las características estándar de un usuario (como un inicio de sesión) más un perfil público dedicado y una billetera digital para sus ganancias.",
        
        processTitle: "El Proceso de Incorporación",
        processDesc: "Este proceso es típicamente manejado por un administrador en el panel de administración.",

        step1Title: "Paso 1: Crear la Cuenta Básica del Usuario",
        step1Desc: "El primer paso es crear una cuenta de usuario básica para el artista. Esta cuenta contendrá su nombre, dirección de correo electrónico y contraseña para iniciar sesión en la plataforma. Esta es la base sobre la cual se construirá su perfil de artista.",
        step2Title: "Paso 2: Habilitar las Funciones de Artista",
        step2Desc: "Una vez que la cuenta básica existe, un administrador debe \"promoverla\" a una cuenta de artista. Esto es como activar un interruptor en el panel de administración que desbloquea características especiales, lo más importante, la capacidad de tener un perfil público de artista y subir obras de arte.",
        step3Title: "Paso 3: Completar el Perfil Público del Artista",
        step3Desc: "Con las funciones de artista habilitadas, el perfil público puede ser completado. Esto puede ser hecho por un administrador, o el artista puede iniciar sesión y hacerlo por sí mismo. Esto incluye:",
        step3Item1: "Subir una foto de perfil (avatar).",
        step3Item2: "Escribir una biografía y descripción.",
        step3Item3: "Añadir sus especialidades artísticas (p. ej., Fotografía, Pintura).",
        step3Item4: "Vincular sus cuentas de redes sociales.",
        step4Title: "Paso 4: Configurar su Billetera",
        step4Desc: "Este es el paso final y más importante para un administrador. Para asegurar que el artista pueda ser pagado por sus ventas, se debe crear una billetera digital y vincularla a su cuenta. Esta es una acción única que prepara su cuenta para recibir pagos de comisiones automáticamente.",

        outcomeTitle: "Resultado Final",
        outcomeDesc: "Después de completar los cuatro pasos, el artista está completamente incorporado. Tendrá un perfil público visible en la galería, la capacidad de subir y gestionar sus obras de arte, y una billetera lista para recibir ganancias de cada venta."
    }
};

export const content = { en, es };

export const codeBlocks = {
    createUserBody: `
// This can be done via the admin panel or user registration.
// Admin endpoint: POST /user/create
{
  "firstName": "Pablo",
  "lastName": "Picasso",
  "username": "pablopicasso",
  "email": "pablo.p@example.com",
  "password": "aVeryStrongPassword123",
  "role": ["Consumer"] // Starts as a Consumer
}
`,
    createUserResponse: `
{
  "success": true,
  "message": "Éxito",
  "result": {
    "firstName": "Pablo",
    "lastName": "Picasso",
    "email": "pablo.p@example.com",
    "username": "pablopicasso",
    "active": true,
    "role": ["Consumer"],
    "_id": "60d0fe4f5311236168a109df" // <-- THE ID YOU NEED
  }
}
`,
    promoteUserBody: `
{
  "userId": "60d0fe4f5311236168a109df" // The ObjectId of the User created
}
`,
    updatePrixerProfileBody: `
// These fields are sent to update the default profile created in the 'promote' step.
{
  "specialty": "Cubism,Painting",
  "description": "One of the most influential artists of the 20th century.",
  "instagram": "pablopicasso",
  "phone": "555-1234",
  "termsAgree": true,
  "status": true // Admin can set the visibility status
}
`,
    createPrixerProfileBody: `
// This is typically form data (multipart/form-data) because of the avatar upload.
// The TUS client handles the file upload, and the server receives the other fields.
{
  "specialty": "Cubism,Painting",
  "description": "One of the most influential artists of the 20th century.",
  "instagram": "pablopicasso",
  "phone": "555-1234",
  "termsAgree": true
}
`,
    createWalletBody: `
// Note: The balance can be set to 0 initially.
{
  "email": "pablo.p@example.com", // The User's email to link the wallet
  "balance": 0
}
`,
    finalUserDocument: `
{
  "_id": ObjectId("60d0fe4f5311236168a109df"),
  "firstName": "Pablo",
  "lastName": "Picasso",
  "username": "pablopicasso",
  "email": "pablo.p@example.com",
  "role": ["Consumer"],
  "account": "bfQ8g5S_j0gN-kYvU7pZl", // <-- Wallet ID (nanoid)
  "prixer": {
    "specialty": ["Cubism", "Painting"],
    "description": "One of the most influential artists of the 20th century.",
    "avatar": "https://<your-bucket-url>/.../avatar.webp",
    "status": true,
    "termsAgree": true,
    "instagram": "pablopicasso",
    "phone": "555-1234"
  }
}
`
};