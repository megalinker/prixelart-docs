const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Preferences",
        description: "This section details the API endpoints used for managing site-wide preferences, content, and configurations. This includes the homepage carousel, legal documents like Terms & Conditions, and utility endpoints for dynamic values.",

        authSectionTitle: "Authentication & Errors",
        authNote: "All `POST`, `PUT`, and `DELETE` endpoints in this module are protected and require administrator authentication. The client must send the `adminToken` cookie with the request.",
        error401Desc: "Returned if the `adminToken` cookie is missing or invalid.",
        error403Desc: "Returned if the authenticated admin does not have the specific permission required for the action (e.g., `preferences.createBanner`).",
        error404Desc: "Returned for `DELETE` or `PUT` requests when the specified resource ID (e.g., a carousel item) does not exist.",

        carouselTitle: "Carousel Management",
        carouselDesc: "These endpoints control the images displayed in the homepage carousel. There are separate carousels for `desktop` and `mobile` views.",
        carouselModelTitle: "Data Model: `CarouselItem`",
        carouselModelId: "Unique identifier for the item.",
        carouselModelType: "Enum: 'desktop' or 'mobile'.",
        carouselModelUrl: "The public URL of the banner image.",
        carouselModelPosition: "The display order of the item within its type, starting from 1.",

        readCarouselTitle: "Read All Carousel Images",
        readCarouselDesc: "Retrieves a list of all carousel items for both desktop and mobile, sorted by their `position`. This is a public endpoint used by the frontend to display the banners.",
        createCarouselTitle: "Create Carousel Item",
        createCarouselDesc: "Adds a new image to the carousel. The new item is automatically added to the end of the list for its specified `type`.",
        deleteCarouselTitle: "Delete Carousel Item",
        deleteCarouselDesc: "Removes a carousel item by its MongoDB ObjectId. The positions of the remaining items of the same type are automatically re-ordered.",
        updateOrderTitle: "Update Carousel Order",
        updateOrderDesc: "Re-orders the carousel items for a specific type (`desktop` or `mobile`). The request body must contain an array of the item `_id`s in the desired new order.",

        termsTitle: "Terms & Conditions",
        termsModelTitle: "Data Model: `TermsAndConditions`",
        termsModelContent: "An HTML string containing the full terms document.",
        readTermsTitle: "Read Terms & Conditions",
        readTermsDesc: "Retrieves the current Terms & Conditions document. This is a public endpoint.",
        updateTermsTitle: "Update Terms & Conditions",
        updateTermsDesc: "Updates the site-wide Terms & Conditions. The content should be provided as an HTML string.",
        updateTermsAlert: "<strong>Important:</strong> Updating the terms will automatically set the `termsAgree` flag to `false` for all existing Prixers, requiring them to re-accept the new terms.",

        utilityTitle: "Utility Endpoints",
        readDollarTitle: "Read Dollar Value",
        readDollarDesc: "Fetches the current official USD to local currency exchange rate from an external API (`bcv-exchange-rates.vercel.app`). This is a public endpoint used to display reference prices on the frontend.",

        labels: {
            permissionRequired: "Permission Required:",
            urlParam: "URL Parameter:",
            reqBody: "Request Body:",
            success201: "Success Response (201):",
            success200: "Success Response (200):",
            paramIdDesc: "<code>id</code> (string): The MongoDB ObjectId of the carousel item to delete.",
            paramTypeDesc: "<code>type</code> (string): 'desktop' or 'mobile'"
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Site Content & Configuration",
        description: "This module provides administrators with the tools to manage dynamic content and key settings for the public-facing website. This includes homepage banners, legal documents, and other site-wide configurations.",

        usersTitle: "Typical Users",
        usersDesc: "Different teams within the organization will interact with this module:",
        marketingRole: "Manages the Homepage Banners to align with current campaigns and promotions.",
        legalRole: "Updates the Terms & Conditions to reflect new business policies or legal requirements.",

        bannersTitle: "Homepage Banners (Carousel)",
        bannersDesc: "The homepage carousel is a primary marketing tool for featuring promotions, new artists, or important announcements. This feature allows admins to keep the homepage fresh and engaging.",
        bannersFeature1: "You can upload and manage different sets of images optimized for desktop and mobile users, ensuring the best visual experience on any device.",
        bannersFeature2: "Administrators can upload new banners, remove outdated ones, and reorder the sequence of images at any time through the admin panel.",

        legalTitle: "Legal Documents (Terms & Conditions)",
        legalDesc: "This feature allows administrators to view and update the official Terms & Conditions for the platform. Maintaining up-to-date legal documents is crucial for business operations.",
        legalAlert: "<strong>Important Business Rule:</strong> When the Terms & Conditions are updated, the system automatically requires all existing artists (Prixers) to review and re-accept the new terms. They will be prompted to do so upon their next login, ensuring compliance across the platform.",

        utilityTitle_business: "Utility Settings",
        utilityDesc: "The platform includes automated utilities to enhance the user experience.",
        utilityFeature1: "The system can automatically fetch the current official USD-to-local currency exchange rate. This allows us to display helpful, up-to-date reference prices to customers on the website."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Preferencias",
        description: "Esta sección detalla los endpoints de la API utilizados para gestionar las preferencias, el contenido y las configuraciones de todo el sitio. Esto incluye el carrusel de la página de inicio, documentos legales como los Términos y Condiciones, y endpoints de utilidad para valores dinámicos.",

        authSectionTitle: "Autenticación y Errores",
        authNote: "Todos los endpoints `POST`, `PUT` y `DELETE` en este módulo están protegidos y requieren autenticación de administrador. El cliente debe enviar la cookie `adminToken` con la solicitud.",
        error401Desc: "Se devuelve si la cookie `adminToken` falta o es inválida.",
        error403Desc: "Se devuelve si el administrador autenticado no tiene el permiso específico requerido para la acción (p. ej., `preferences.createBanner`).",
        error404Desc: "Se devuelve para solicitudes `DELETE` o `PUT` cuando el ID del recurso especificado (p. ej., un ítem del carrusel) no existe.",

        carouselTitle: "Gestión del Carrusel",
        carouselDesc: "Estos endpoints controlan las imágenes que se muestran en el carrusel de la página de inicio. Hay carruseles separados para las vistas de `desktop` y `mobile`.",
        carouselModelTitle: "Modelo de Datos: `CarouselItem`",
        carouselModelId: "Identificador único para el ítem.",
        carouselModelType: "Enum: 'desktop' o 'mobile'.",
        carouselModelUrl: "La URL pública de la imagen del banner.",
        carouselModelPosition: "El orden de visualización del ítem dentro de su tipo, comenzando desde 1.",

        readCarouselTitle: "Leer Todas las Imágenes del Carrusel",
        readCarouselDesc: "Recupera una lista de todos los ítems del carrusel, tanto para escritorio como para móvil, ordenados por su `position`. Este es un endpoint público utilizado por el frontend para mostrar los banners.",
        createCarouselTitle: "Crear Ítem de Carrusel",
        createCarouselDesc: "Añade una nueva imagen al carrusel. El nuevo ítem se añade automáticamente al final de la lista para su `type` especificado.",
        deleteCarouselTitle: "Eliminar Ítem de Carrusel",
        deleteCarouselDesc: "Elimina un ítem del carrusel por su ObjectId de MongoDB. Las posiciones de los ítems restantes del mismo tipo se reordenan automáticamente.",
        updateOrderTitle: "Actualizar Orden del Carrusel",
        updateOrderDesc: "Reordena los ítems del carrusel para un tipo específico (`desktop` o `mobile`). El cuerpo de la solicitud debe contener un array de los `_id` de los ítems en el nuevo orden deseado.",

        termsTitle: "Términos y Condiciones",
        termsModelTitle: "Modelo de Datos: `TermsAndConditions`",
        termsModelContent: "Una cadena de texto HTML que contiene el documento completo de los términos.",
        readTermsTitle: "Leer Términos y Condiciones",
        readTermsDesc: "Recupera el documento actual de Términos y Condiciones. Este es un endpoint público.",
        updateTermsTitle: "Actualizar Términos y Condiciones",
        updateTermsDesc: "Actualiza los Términos y Condiciones de todo el sitio. El contenido debe proporcionarse como una cadena de texto HTML.",
        updateTermsAlert: "<strong>Importante:</strong> Actualizar los términos establecerá automáticamente la bandera `termsAgree` en `false` para todos los Prixers existentes, requiriendo que vuelvan a aceptar los nuevos términos.",

        utilityTitle: "Endpoints de Utilidad",
        readDollarTitle: "Leer Valor del Dólar",
        readDollarDesc: "Obtiene la tasa de cambio oficial actual de USD a la moneda local desde una API externa (`bcv-exchange-rates.vercel.app`). Este es un endpoint público utilizado para mostrar precios de referencia en el frontend.",

        labels: {
            permissionRequired: "Permiso Requerido:",
            urlParam: "Parámetro de URL:",
            reqBody: "Cuerpo de la Solicitud:",
            success201: "Respuesta Exitosa (201):",
            success200: "Respuesta Exitosa (200):",
            paramIdDesc: "<code>id</code> (string): El ObjectId de MongoDB del ítem de carrusel a eliminar.",
            paramTypeDesc: "<code>type</code> (string): 'desktop' o 'mobile'"
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Contenido y Configuración del Sitio",
        description: "Este módulo proporciona a los administradores las herramientas para gestionar el contenido dinámico y las configuraciones clave del sitio web público. Esto incluye banners de la página de inicio, documentos legales y otras configuraciones a nivel de sitio.",

        usersTitle: "Usuarios Típicos",
        usersDesc: "Diferentes equipos dentro de la organización interactuarán con este módulo:",
        marketingRole: "Gestiona los Banners de la Página de Inicio para alinearlos con las campañas y promociones actuales.",
        legalRole: "Actualiza los Términos y Condiciones para reflejar nuevas políticas de negocio o requisitos legales.",

        bannersTitle: "Banners de la Página de Inicio (Carrusel)",
        bannersDesc: "El carrusel de la página de inicio es una herramienta de marketing principal para destacar promociones, nuevos artistas o anuncios importantes. Esta función permite a los administradores mantener la página de inicio fresca y atractiva.",
        bannersFeature1: "Puedes subir y gestionar diferentes conjuntos de imágenes optimizadas para usuarios de escritorio y móviles, asegurando la mejor experiencia visual en cualquier dispositivo.",
        bannersFeature2: "Los administradores pueden subir nuevos banners, eliminar los obsoletos y reordenar la secuencia de imágenes en cualquier momento a través del panel de administración.",

        legalTitle: "Documentos Legales (Términos y Condiciones)",
        legalDesc: "Esta función permite a los administradores ver y actualizar los Términos y Condiciones oficiales de la plataforma. Mantener documentos legales actualizados es crucial para las operaciones del negocio.",
        legalAlert: "<strong>Regla de Negocio Importante:</strong> Cuando se actualizan los Términos y Condiciones, el sistema requiere automáticamente que todos los artistas existentes (Prixers) revisen y acepten de nuevo los nuevos términos. Se les pedirá que lo hagan en su próximo inicio de sesión, asegurando el cumplimiento en toda la plataforma.",

        utilityTitle_business: "Configuraciones de Utilidad",
        utilityDesc: "La plataforma incluye utilidades automatizadas para mejorar la experiencia del usuario.",
        utilityFeature1: "El sistema puede obtener automáticamente la tasa de cambio oficial actual de USD a la moneda local. Esto nos permite mostrar precios de referencia útiles y actualizados a los clientes en el sitio web."
    }
};

export const content = { en, es };

export const codeBlocks = {
    createCarouselItemBody: `
{
  "type": "desktop",
  "imageURL": "https://your-public-bucket.digitaloceanspaces.com/uploads/banner-image.webp"
}
`,
    createCarouselItemSuccess: `
{
  "success": true,
  "message": "Carousel item created successfully.",
  "result": {
    "type": "desktop",
    "imageURL": "https://your-public-bucket.digitaloceanspaces.com/uploads/banner-image.webp",
    "position": 3,
    "_id": "60d0fe4f5311236168a109df"
  }
}
`,
    updateCarouselOrderBody: `
{
  "orderedIds": [
    "60d0fe4f5311236168a109de",
    "60d0fe4f5311236168a109dd",
    "60d0fe4f5311236168a109df"
  ]
}
`,
    updateTermsBody: `
{
  "termsAndConditions": "<h1>New Terms of Service</h1><p>Here are the updated terms...</p>"
}
`,
    readDollarValueSuccess: `
{
  "dollarValue": 36.55
}
`,
    error401Unauthorized: `
{
  "success": false,
  "message": "No has iniciado sesión. Por favor inicia sesión para continuar."
}
`,
    error403Forbidden: `
{
  "success": false,
  "message": "No tienes permiso para crear Banners."
}
`,
    error404NotFound: `
{
  "success": false,
  "message": "Carousel item not found."
}
`
};