const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Prixers",
        description: "This section covers the API endpoints for managing Prixers. A \"Prixer\" is not a separate collection but rather a special role and an embedded sub-document within the main `users` collection.",
        keyConcept: "<strong>Key Concept:</strong> A Prixer is a standard `User` that has a `prixer` object field. This object contains all the specific profile information for the artist or creator.",

        onboardingTitle: "Onboarding & Management",
        createProfileTitle: "Create Prixer Profile (User Registration)",
        createProfileDesc: "This endpoint is used by an authenticated user to complete their Prixer profile. It populates the `prixer` sub-document with their specific artist information. The user must already exist.",
        createProfileAlert: "The user's avatar must be uploaded separately via the TUS server before calling this endpoint. The server will retrieve the avatar URL from the user's session.",
        promoteTitle: "Promote User to Prixer (Admin)",
        promoteDesc: "An admin-only method for creating a Prixer. It takes an existing `User` ObjectId and adds a default `prixer` sub-document to it, officially promoting them.",
        updateProfileTitle: "Update Prixer Profile",
        updateProfileDesc: "Updates a Prixer's profile information. The user-facing route (`/prixer/update`) infers the ID from the auth token. The admin route (`/prixer/admin/update/:id`) uses a URL parameter. Admins have the additional ability to modify the `status` field.",
        updateVisibilityTitle: "Update Prixer Visibility (Ban/Unban)",
        updateVisibilityDesc: "An admin-only endpoint to change the `status` of a Prixer's profile, effectively making them visible or hidden from the public site.",
        deleteProfileTitle: "Delete Prixer Profile (Demote)",
        deleteProfileDesc: "Removes the `prixer` sub-document from a user, effectively demoting them back to a standard user. The user account itself is not deleted.",

        retrievalTitle: "Data Retrieval",
        getByUsernameTitle: "Get Prixer by Username",
        getByUsernameDesc: "Public endpoint to retrieve a single Prixer's complete user and profile data. Used for public profile pages.",
        readAllAdminTitle: "Read All Prixers (Admin)",
        readAllAdminDesc: "Retrieves a list of all users who have a Prixer profile, regardless of their status (active or inactive).",
        readAllActiveTitle: "Read All Active Prixers (Public)",
        readAllActiveDesc: "Public endpoint that retrieves a list of all Prixers who are currently active and visible (`status: true`).",

        dashboardTitle: "Dashboard & Stats",
        getStatsTitle: "Get Prixer Dashboard Stats",
        getStatsDesc: "Retrieves aggregated statistics for a specific Prixer's dashboard. This includes their top-selling art, the most popular products featuring their art, and general platform-wide statistics for comparison.",

        termsTitle: "Terms & Conditions",
        updateTermsIndividualTitle: "Update Terms Agreement (Individual)",
        updateTermsIndividualDesc: "Used by an authenticated Prixer to set their `termsAgree` flag to true after reading and accepting the terms and conditions.",
        updateTermsGlobalTitle: "Update Terms Agreement (Global Reset)",
        updateTermsGlobalDesc: "An admin endpoint used after updating the global Terms & Conditions. This sets the `termsAgree` flag to `false` for ALL Prixers, forcing them to re-accept the new terms upon their next login.",

        labels: {
            reqBody: "Request Body:",
            successResponse: "Success Response (200):",
            permissionRequired: "Permission Required:",
            authRequired: "Authentication Required:",
            prixerAuth: "Authenticated as the Prixer being updated.",
            adminOrPrixerAuth: "Authenticated as the Prixer being updated, OR Admin with `users.updateUser` permission.",
            userCreationAuth: "Authenticated as the user creating the profile.",
            statsAuth: "Authenticated as the Prixer whose stats are being requested."
        }
    },
    // --- Business Content ---
    business: {
        title: "Artist (Prixer) Management",
        description: "This module provides all the tools needed to manage the artists and creators on the platform, who we call \"Prixers\". This includes onboarding new artists, managing their public profiles, and handling their terms and conditions agreements.",
        keyConcept: "<strong>Key Concept:</strong> An \"Artist\" is a special type of user account. They have all the standard user features, plus a dedicated public profile where they can showcase their work, share social media links, and write a biography.",

        coreFeaturesTitle: "Core Features of Artist Management",
        feature1Title: "Onboarding New Artists",
        feature1Desc: "Administrators can convert any standard user account into an Artist account. This 'promotion' process unlocks the artist-specific features for that user. (See the Onboarding a New Prixer guide for the full workflow).",
        feature2Title: "Profile Management",
        feature2Desc: "An artist's profile information (like their biography, specialties, and social media links) can be updated by both the artist themselves through their account settings, or by an administrator in the admin panel.",
        feature3Title: "Visibility Control (Featuring & Hiding)",
        feature3Desc: "Administrators have the ability to control whether an artist's profile is visible to the public. This can be used to feature approved artists or temporarily hide profiles that are incomplete or under review.",
        feature4Title: "Viewing Artist Information",
        feature4Desc: "The system provides a public-facing profile page for each visible artist. Additionally, administrators have access to a comprehensive list of all artists in the system, both active and inactive.",
        feature5Title: "Removing an Artist Profile",
        feature5Desc: "If an artist leaves the platform, an administrator can remove their artist profile. This action converts them back to a standard user account but does not delete their account entirely, preserving their order history.",

        termsManagementTitle: "Managing Terms & Conditions",
        termsManagementDesc: "The platform includes a system for managing artist agreements with the site's Terms & Conditions.",
        termsFeature1Title: "Individual Agreement",
        termsFeature1Desc: "Artists must agree to the terms and conditions to maintain an active profile. The system tracks their agreement status.",
        termsFeature2Title: "Global Updates",
        termsFeature2Desc: "When the company updates its Terms & Conditions, an administrator can trigger a global reset. This will require all artists to review and re-accept the new terms the next time they log in, ensuring compliance."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Prixers",
        description: "Esta sección cubre los endpoints de la API para gestionar Prixers. Un \"Prixer\" no es una colección separada, sino un rol especial y un subdocumento incrustado dentro de la colección principal de `users`.",
        keyConcept: "<strong>Concepto Clave:</strong> Un Prixer es un `Usuario` estándar que tiene un campo de objeto `prixer`. Este objeto contiene toda la información de perfil específica para el artista o creador.",

        onboardingTitle: "Incorporación y Gestión",
        createProfileTitle: "Crear Perfil de Prixer (Registro de Usuario)",
        createProfileDesc: "Este endpoint es utilizado por un usuario autenticado para completar su perfil de Prixer. Rellena el subdocumento `prixer` con su información de artista específica. El usuario ya debe existir.",
        createProfileAlert: "El avatar del usuario debe subirse por separado a través del servidor TUS antes de llamar a este endpoint. El servidor recuperará la URL del avatar de la sesión del usuario.",
        promoteTitle: "Promover Usuario a Prixer (Admin)",
        promoteDesc: "Un método solo para administradores para crear un Prixer. Toma el ObjectId de un `Usuario` existente y le añade un subdocumento `prixer` por defecto, promoviéndolo oficialmente.",
        updateProfileTitle: "Actualizar Perfil de Prixer",
        updateProfileDesc: "Actualiza la información del perfil de un Prixer. La ruta para el usuario (`/prixer/update`) infiere el ID del token de autenticación. La ruta de administrador (`/prixer/admin/update/:id`) utiliza un parámetro en la URL. Los administradores tienen la capacidad adicional de modificar el campo `status`.",
        updateVisibilityTitle: "Actualizar Visibilidad de Prixer (Bloquear/Desbloquear)",
        updateVisibilityDesc: "Un endpoint solo para administradores para cambiar el `status` del perfil de un Prixer, haciéndolo visible u oculto en el sitio público.",
        deleteProfileTitle: "Eliminar Perfil de Prixer (Degradar)",
        deleteProfileDesc: "Elimina el subdocumento `prixer` de un usuario, degradándolo efectivamente a un usuario estándar. La cuenta de usuario en sí no se elimina.",

        retrievalTitle: "Recuperación de Datos",
        getByUsernameTitle: "Obtener Prixer por Nombre de Usuario",
        getByUsernameDesc: "Endpoint público para recuperar los datos completos del usuario y perfil de un único Prixer. Se utiliza para las páginas de perfil públicas.",
        readAllAdminTitle: "Leer Todos los Prixers (Admin)",
        readAllAdminDesc: "Recupera una lista de todos los usuarios que tienen un perfil de Prixer, independientemente de su estado (activo o inactivo).",
        readAllActiveTitle: "Leer Todos los Prixers Activos (Público)",
        readAllActiveDesc: "Endpoint público que recupera una lista de todos los Prixers que están actualmente activos y visibles (`status: true`).",

        dashboardTitle: "Panel y Estadísticas",
        getStatsTitle: "Obtener Estadísticas del Panel de Prixer",
        getStatsDesc: "Recupera estadísticas agregadas para el panel de un Prixer específico. Esto incluye su arte más vendido, los productos más populares con su arte y estadísticas generales de la plataforma para comparación.",

        termsTitle: "Términos y Condiciones",
        updateTermsIndividualTitle: "Actualizar Aceptación de Términos (Individual)",
        updateTermsIndividualDesc: "Utilizado por un Prixer autenticado para establecer su bandera `termsAgree` en verdadero después de leer y aceptar los términos y condiciones.",
        updateTermsGlobalTitle: "Actualizar Aceptación de Términos (Reinicio Global)",
        updateTermsGlobalDesc: "Un endpoint de administrador utilizado después de actualizar los Términos y Condiciones globales. Esto establece la bandera `termsAgree` en `false` para TODOS los Prixers, obligándolos a volver a aceptar los nuevos términos en su próximo inicio de sesión.",

        labels: {
            reqBody: "Cuerpo de la Solicitud:",
            successResponse: "Respuesta Exitosa (200):",
            permissionRequired: "Permiso Requerido:",
            authRequired: "Autenticación Requerida:",
            prixerAuth: "Autenticado como el Prixer que se está actualizando.",
            adminOrPrixerAuth: "Autenticado como el Prixer que se está actualizando, O Admin con el permiso `users.updateUser`.",
            userCreationAuth: "Autenticado como el usuario que crea el perfil.",
            statsAuth: "Autenticado como el Prixer cuyas estadísticas se solicitan."
        }
    },
    // --- Business Content ---
    business: {
        title: "Gestión de Artistas (Prixers)",
        description: "Este módulo proporciona todas las herramientas necesarias para gestionar a los artistas y creadores en la plataforma, a quienes llamamos \"Prixers\". Esto incluye la incorporación de nuevos artistas, la gestión de sus perfiles públicos y el manejo de sus acuerdos de términos y condiciones.",
        keyConcept: "<strong>Concepto Clave:</strong> Una cuenta de \"Artista\" es un tipo especial de cuenta de usuario. Tienen todas las características de un usuario estándar, además de un perfil público dedicado donde pueden mostrar su trabajo, compartir enlaces de redes sociales y escribir una biografía.",

        coreFeaturesTitle: "Características Principales de la Gestión de Artistas",
        feature1Title: "Incorporación de Nuevos Artistas",
        feature1Desc: "Los administradores pueden convertir cualquier cuenta de usuario estándar en una cuenta de Artista. Este proceso de 'promoción' desbloquea las funciones específicas del artista para ese usuario. (Consulte la guía de Incorporación de un Nuevo Prixer para el flujo de trabajo completo).",
        feature2Title: "Gestión de Perfil",
        feature2Desc: "La información del perfil de un artista (como su biografía, especialidades y enlaces de redes sociales) puede ser actualizada tanto por el propio artista a través de la configuración de su cuenta, como por un administrador en el panel de administración.",
        feature3Title: "Control de Visibilidad (Destacar y Ocultar)",
        feature3Desc: "Los administradores tienen la capacidad de controlar si el perfil de un artista es visible para el público. Esto se puede utilizar para destacar artistas aprobados o para ocultar temporalmente perfiles que están incompletos o en revisión.",
        feature4Title: "Visualización de Información del Artista",
        feature4Desc: "El sistema proporciona una página de perfil pública para cada artista visible. Además, los administradores tienen acceso a una lista completa de todos los artistas en el sistema, tanto activos como inactivos.",
        feature5Title: "Eliminación de un Perfil de Artista",
        feature5Desc: "Si un artista abandona la plataforma, un administrador puede eliminar su perfil de artista. Esta acción lo convierte de nuevo en una cuenta de usuario estándar pero no elimina su cuenta por completo, preservando su historial de pedidos.",

        termsManagementTitle: "Gestión de Términos y Condiciones",
        termsManagementDesc: "La plataforma incluye un sistema para gestionar los acuerdos de los artistas con los Términos y Condiciones del sitio.",
        termsFeature1Title: "Aceptación Individual",
        termsFeature1Desc: "Los artistas deben aceptar los términos y condiciones para mantener un perfil activo. El sistema rastrea el estado de su aceptación.",
        termsFeature2Title: "Actualizaciones Globales",
        termsFeature2Desc: "Cuando la empresa actualiza sus Términos y Condiciones, un administrador puede activar un reinicio global. Esto requerirá que todos los artistas revisen y vuelvan a aceptar los nuevos términos la próxima vez que inicien sesión, garantizando el cumplimiento."
    }
};

export const content = { en, es };

export const codeBlocks = {
    prixerSubDocument: `
// This 'prixer' object is embedded within a 'User' document.
{
  "prixer": {
    "specialty": ["Photography", "Digital Art"],
    "description": "Capturing moments and creating digital wonders.",
    "instagram": "prixer_ig",
    "twitter": "prixer_tw",
    "facebook": "prixer_fb",
    "phone": "+1234567890",
    "avatar": "https://path.to/avatar.jpg",
    "status": true, // Is the profile visible on the public site?
    "termsAgree": true // Has the prixer agreed to the latest terms?
  }
}
`,
    registerPrixerBody: `
// The userId is passed in the URL: /prixer-registration/:userId
// The avatar is handled via a separate TUS upload and retrieved from the session.
{
  "specialty": "Digital Art,Illustration", // Can be a comma-separated string
  "description": "My artist bio goes here.",
  "instagram": "my_art_insta",
  "termsAgree": true
}
`,
    promoteUserBody: `
{
  "userId": "60d0fe4f5311236168a109ca" // The ObjectId of the User to promote
}
`,
    updatePrixerBody: `
// Sent by an admin OR the authenticated prixer.
// Only include the fields you want to change.
{
  "description": "An updated description of my work and style.",
  "instagram": "my_new_instagram",
  "phone": "+0987654321",
  "status": false // Only an admin can change this field
}
`,
    updateVisibilityBody: `{ "status": false }`,
    deletePrixerBody: `{ "prixerId": "60d0fe4f5311236168a109ca" }`,
    updateTermsIndividualBody: `{ "termsAgree": true }`,
    updateTermsGlobalBody: `{ "termsAgree": false }`,
    getPrixerSuccess: `
{
  "success": true,
  "message": "Prixer user found.",
  "result": {
    "_id": "60d0fe4f5311236168a109ca",
    "username": "bestprixer",
    "email": "prixer@example.com",
    "firstName": "John",
    "lastName": "Artist",
    "prixer": {
      "specialty": ["Photography"],
      "description": "...",
      "avatar": "...",
      "status": true,
      "termsAgree": true
    }
  }
}
`,
    readAllSuccess: `
{
  "success": true,
  "message": "Active Prixer users retrieved.",
  "result": [
    {
      "_id": "60d0fe4f5311236168a109ca",
      "username": "bestprixer",
      "prixer": { ... }
    },
    {
      "_id": "60d0ff8f5311236168a109cb",
      "username": "anotherprixer",
      "prixer": { ... }
    }
  ]
}
`,
    getStatsSuccess: `
{
  "success": true,
  "message": "Estadísticas recopiladas para bestprixer",
  "result": {
    "myArtStats": [
      {
        "artId": "ART123",
        "title": "Sunset Over the City",
        "comission": 15,
        "selled": 25
      }
    ],
    "topCategories": [
      { "category": "Photography", "count": 150 },
      { "category": "Abstract", "count": 95 }
    ],
    "topProducts": [
      { "product": "Canvas Print 20x30", "count": 80 },
      { "product": "Mug", "count": 120 }
    ],
    "myProductStats": [
      { "product": "Canvas Print 20x30", "count": 15 },
      { "product": "T-Shirt", "count": 5 }
    ]
  }
}
`
};