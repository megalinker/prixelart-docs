// This file holds all the translatable content for the ApiArt page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Art",
        description: "This section details the API endpoints for managing Art pieces. Art is the core creative work uploaded by Prixers, which is then applied to various Products.",
        idNote: "<strong>Note on IDs:</strong> Most endpoints use the MongoDB Object ID (`_id`) for identification. However, the public-facing `/art/read-by-id/:id` endpoint uses the custom, human-readable `artId` (e.g., \"DH-01\").",

        crudTitle: "Art Management (CRUD)",
        createArtTitle: "Create Art",
        createArtDesc: "Creates a new art piece. Requires an authenticated user (Prixer) session. The image should be uploaded first via the Tus server, and the resulting public URL should be included in the `imageUrl` and `artLocation` fields.",
        devNoteCreate: "<strong>Developer Note:</strong> The permission check for this endpoint (`req.permissions?.art.createArt`) is currently commented out in `artControllers.ts`. It relies solely on user authentication at present.",

        updateArtAdminTitle: "Update Art (Admin)",
        routeConflictTitle: "Critical: Route Conflict",
        routeConflictDesc: "This endpoint shares the exact same URL and HTTP method (`PUT /art/update/:id`) as the \"Update Art (Prixer)\" endpoint. In Express.js, only the first route defined will ever be executed. Since the Admin route is defined first in `artRoutes.ts`, the <strong>Prixer update route is currently unreachable and will never run.</strong>",
        updateArtAdminDesc: "Updates an art piece's details. The `:id` in the URL refers to the MongoDB `_id`. This endpoint is for Admins.",

        updateArtPrixerTitle: "Update Art (Prixer)",
        updateArtPrixerDesc: "Allows a Prixer to update their own art. The `:id` is the MongoDB `_id`. <strong>Note: Due to the route conflict mentioned above, this endpoint is currently non-functional.</strong>",

        deleteArtTitle: "Delete Art",
        deleteArtDesc: "Permanently deletes an art piece. The `:id` is the MongoDB `_id`.",

        disableArtTitle: "Disable Art",
        disableArtDesc: "Sets an art piece's `visible` property to `false`. The `:id` is the MongoDB `_id`.",

        readingTitle: "Reading & Querying Art",
        readAllAdminTitle: "Read All Arts (Admin)",
        readAllAdminDesc: "Retrieves a complete list of all art pieces in the database, regardless of visibility status.",

        readGalleryTitle: "Read Art Gallery (Public)",
        readGalleryDesc: "A flexible, public endpoint for querying visible art. Used to populate the main art gallery on the frontend. Returns a random sample of matching results.",

        readByPrixerTitle: "Read All by Prixer (Public)",
        readByPrixerDesc: "Retrieves a paginated and sortable list of all visible art for a specific Prixer.",

        readByIdPublicTitle: "Read One by Art ID (Public)",
        readByIdPublicDesc: "Retrieves a single visible art piece using its custom `artId` (e.g., \"DH-01\").",

        readByIdAdminTitle: "Read One by Object ID (Admin)",
        readByIdAdminDesc: "Retrieves a single art piece, visible or not, using its MongoDB `_id`. Primarily for admin panel usage.",

        utilsTitle: "Art Utilities",
        getLatestTitle: "Get Latest Arts",
        getLatestDesc: "Retrieves the 20 most recently created, visible art pieces. Publicly accessible.",

        getRandomTitle: "Get Random Art",
        getRandomDesc: "Retrieves a single random, visible art piece. Publicly accessible.",

        rankArtTitle: "Rank Art",
        rankArtDesc: "Updates an art piece with ranking points and certificate data. The `:id` is the MongoDB `_id`.",

        getBestSellersTitle: "Get Best Sellers",
        getBestSellersAlert: "The controller for this endpoint (`artControllers.readBestSellers`) expects `req.body.orders`, but it is defined as a `GET` request, which cannot have a body. To function as intended, this route should be changed to a `POST` request.",

        anomaliesTitle: "Anomalous & Deprecated Endpoints",
        anomalousGetTitle: "Update Art (Anomalous GET)",
        anomalousGetDesc: "An additional route exists that incorrectly uses the `GET` method to point to the `updateArtAsPrixer` controller. This is against REST principles (GET should be idempotent and not modify data) and is likely a copy-paste error in `artRoutes.ts`. It is functionally a duplicate of the Prixer's `PUT` route but should be considered deprecated and removed to avoid confusion and potential security issues.",

        labels: {
            auth: "Authentication:",
            authAdmin: "Admin",
            authUser: "User (Prixer)",
            authNone: "None",
            permission: "Permission Required:",
            reqBody: "Request Body:",
            urlParams: "URL Parameters:",
            successResponse: "Success Response:",
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Art & Gallery Management",
        description: "This module is the heart of our creative catalog. It covers all operations related to the artwork submitted by our artists (Prixers), from the initial upload to its display in the public gallery for customers.",
        keyConcept: "<strong>Key Concept:</strong> \"Art\" is the digital creation itself (e.g., a photograph or design). A \"Product\" is the physical item it's printed on (e.g., a t-shirt). This module deals exclusively with the \"Art\".",

        featuresTitle: "Key Features & Processes",
        feature1Title: "Art Submission",
        feature1Desc: "Artists (Prixers) can upload their new creations through their personal dashboard. They provide essential details like a title, description, and tags to make their work discoverable.",
        feature2Title: "Admin Curation and Approval",
        feature2Desc: "All new submissions are reviewed by our administrative team. Admins have the tools to approve art to go live, request changes, or temporarily hide a piece from the public gallery for quality control.",
        feature3Title: "Public Gallery",
        feature3Desc: "Approved art is automatically displayed in our main gallery on the website. Customers can browse, search, and filter this gallery to find artwork they love.",
        feature4Title: "Artist Portfolios",
        feature4Desc: "Each artist has their own public portfolio page, which automatically displays all of their approved and visible artwork, allowing customers to browse the work of a specific creator.",
        feature5Title: "Content Editing",
        feature5Desc: "Both artists and admins can edit the details of an art piece (like its title or description) to improve its listing and searchability.",

        discoveryTitle: "Discovery & Promotion Tools",
        discoveryDesc: "Beyond basic management, the system includes features to help promote artwork and enhance the customer experience:",
        discovery1Title: "Search and Filtering",
        discovery1Desc: "The main gallery is highly flexible, allowing customers to search by keywords (e.g., 'sunset'), filter by category (e.g., 'Photography'), or view all works from a specific artist.",
        discovery2Title: "Featured Content",
        discovery2Desc: "The system can automatically feature the newest submissions or a random piece of art on pages like the homepage, ensuring fresh content is always visible.",
        discovery3Title: "Best Sellers",
        discovery3Desc: "The platform can identify and showcase the most popular art pieces based on sales data, helping to highlight trending content."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Arte",
        description: "Esta sección detalla los endpoints de la API para gestionar las piezas de Arte. El Arte es el trabajo creativo principal subido por los Prixers, que luego se aplica a diversos Productos.",
        idNote: "<strong>Nota sobre los IDs:</strong> La mayoría de los endpoints utilizan el Object ID de MongoDB (`_id`) para la identificación. Sin embargo, el endpoint público `/art/read-by-id/:id` utiliza el `artId` personalizado y legible por humanos (p. ej., \"DH-01\").",

        crudTitle: "Gestión de Arte (CRUD)",
        createArtTitle: "Crear Arte",
        createArtDesc: "Crea una nueva pieza de arte. Requiere una sesión de usuario (Prixer) autenticado. La imagen debe subirse primero a través del servidor Tus, y la URL pública resultante debe incluirse en los campos `imageUrl` y `artLocation`.",
        devNoteCreate: "<strong>Nota de desarrollador:</strong> La verificación de permisos para este endpoint (`req.permissions?.art.createArt`) está actualmente comentada en `artControllers.ts`. Actualmente, se basa únicamente en la autenticación del usuario.",

        updateArtAdminTitle: "Actualizar Arte (Admin)",
        routeConflictTitle: "Crítico: Conflicto de Ruta",
        routeConflictDesc: "Este endpoint comparte exactamente la misma URL y método HTTP (`PUT /art/update/:id`) que el endpoint \"Actualizar Arte (Prixer)\". En Express.js, solo se ejecutará la primera ruta definida. Dado que la ruta de Admin se define primero en `artRoutes.ts`, la <strong>ruta de actualización de Prixer es actualmente inalcanzable y nunca se ejecutará.</strong>",
        updateArtAdminDesc: "Actualiza los detalles de una pieza de arte. El `:id` en la URL se refiere al `_id` de MongoDB. Este endpoint es para Administradores.",

        updateArtPrixerTitle: "Actualizar Arte (Prixer)",
        updateArtPrixerDesc: "Permite a un Prixer actualizar su propio arte. El `:id` es el `_id` de MongoDB. <strong>Nota: Debido al conflicto de ruta mencionado anteriormente, este endpoint no está funcionando actualmente.</strong>",

        deleteArtTitle: "Eliminar Arte",
        deleteArtDesc: "Elimina permanentemente una pieza de arte. El `:id` es el `_id` de MongoDB.",

        disableArtTitle: "Desactivar Arte",
        disableArtDesc: "Establece la propiedad `visible` de una pieza de arte en `false`. El `:id` es el `_id` de MongoDB.",

        readingTitle: "Lectura y Consulta de Arte",
        readAllAdminTitle: "Leer Todas las Artes (Admin)",
        readAllAdminDesc: "Recupera una lista completa de todas las piezas de arte en la base de datos, independientemente de su estado de visibilidad.",

        readGalleryTitle: "Leer Galería de Arte (Público)",
        readGalleryDesc: "Un endpoint público y flexible para consultar arte visible. Se utiliza para poblar la galería de arte principal en el frontend. Devuelve una muestra aleatoria de los resultados coincidentes.",

        readByPrixerTitle: "Leer Todo por Prixer (Público)",
        readByPrixerDesc: "Recupera una lista paginada y ordenable de todo el arte visible para un Prixer específico.",

        readByIdPublicTitle: "Leer Uno por Art ID (Público)",
        readByIdPublicDesc: "Recupera una única pieza de arte visible utilizando su `artId` personalizado (p. ej., \"DH-01\").",

        readByIdAdminTitle: "Leer Uno por Object ID (Admin)",
        readByIdAdminDesc: "Recupera una única pieza de arte, visible o no, utilizando su `_id` de MongoDB. Principalmente para uso en el panel de administración.",

        utilsTitle: "Utilidades de Arte",
        getLatestTitle: "Obtener Últimas Artes",
        getLatestDesc: "Recupera las 20 piezas de arte visibles creadas más recientemente. De acceso público.",

        getRandomTitle: "Obtener Arte Aleatorio",
        getRandomDesc: "Recupera una única pieza de arte visible y aleatoria. De acceso público.",

        rankArtTitle: "Clasificar Arte",
        rankArtDesc: "Actualiza una pieza de arte con puntos de clasificación y datos de certificado. El `:id` es el `_id` de MongoDB.",

        getBestSellersTitle: "Obtener los Más Vendidos",
        getBestSellersAlert: "El controlador para este endpoint (`artControllers.readBestSellers`) espera `req.body.orders`, pero está definido como una solicitud `GET`, que no puede tener cuerpo. Para funcionar como se pretende, esta ruta debería cambiarse a una solicitud `POST`.",

        anomaliesTitle: "Endpoints Anómalos y Obsoletos",
        anomalousGetTitle: "Actualizar Arte (GET Anómalo)",
        anomalousGetDesc: "Existe una ruta adicional que utiliza incorrectamente el método `GET` para apuntar al controlador `updateArtAsPrixer`. Esto va en contra de los principios REST (GET debe ser idempotente y no modificar datos) y es probablemente un error de copiado y pegado en `artRoutes.ts`. Es funcionalmente un duplicado de la ruta `PUT` del Prixer, pero debe considerarse obsoleto y eliminarse para evitar confusiones y posibles problemas de seguridad.",

        labels: {
            auth: "Autenticación:",
            authAdmin: "Admin",
            authUser: "Usuario (Prixer)",
            authNone: "Ninguna",
            permission: "Permiso Requerido:",
            reqBody: "Cuerpo de la Solicitud:",
            urlParams: "Parámetros de URL:",
            successResponse: "Respuesta Exitosa:",
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Gestión de Arte y Galería",
        description: "Este módulo es el corazón de nuestro catálogo creativo. Cubre todas las operaciones relacionadas con las obras de arte enviadas por nuestros artistas (Prixers), desde la carga inicial hasta su exhibición en la galería pública para los clientes.",
        keyConcept: "<strong>Concepto Clave:</strong> \"Arte\" es la creación digital en sí (p. ej., una fotografía o un diseño). Un \"Producto\" es el artículo físico sobre el que se imprime (p. ej., una camiseta). Este módulo se ocupa exclusivamente del \"Arte\".",

        featuresTitle: "Características y Procesos Clave",
        feature1Title: "Envío de Arte",
        feature1Desc: "Los artistas (Prixers) pueden subir sus nuevas creaciones a través de su panel personal. Proporcionan detalles esenciales como un título, descripción y etiquetas para que su trabajo sea fácil de encontrar.",
        feature2Title: "Curación y Aprobación por Administradores",
        feature2Desc: "Todos los nuevos envíos son revisados por nuestro equipo administrativo. Los administradores tienen las herramientas para aprobar que el arte se publique, solicitar cambios o ocultar temporalmente una pieza de la galería pública para control de calidad.",
        feature3Title: "Galería Pública",
        feature3Desc: "El arte aprobado se muestra automáticamente en nuestra galería principal en el sitio web. Los clientes pueden navegar, buscar y filtrar esta galería para encontrar las obras de arte que les encantan.",
        feature4Title: "Portafolios de Artistas",
        feature4Desc: "Cada artista tiene su propia página de portafolio público, que muestra automáticamente todas sus obras de arte aprobadas y visibles, permitiendo a los clientes explorar el trabajo de un creador específico.",
        feature5Title: "Edición de Contenido",
        feature5Desc: "Tanto los artistas como los administradores pueden editar los detalles de una pieza de arte (como su título o descripción) para mejorar su listado y capacidad de búsqueda.",

        discoveryTitle: "Herramientas de Descubrimiento y Promoción",
        discoveryDesc: "Más allá de la gestión básica, el sistema incluye características para ayudar a promover las obras de arte y mejorar la experiencia del cliente:",
        discovery1Title: "Búsqueda y Filtrado",
        discovery1Desc: "La galería principal es muy flexible, permitiendo a los clientes buscar por palabras clave (p. ej., 'atardecer'), filtrar por categoría (p. ej., 'Fotografía') o ver todas las obras de un artista específico.",
        discovery2Title: "Contenido Destacado",
        discovery2Desc: "El sistema puede destacar automáticamente los envíos más nuevos o una pieza de arte al azar en páginas como la de inicio, asegurando que siempre haya contenido fresco visible.",
        discovery3Title: "Los Más Vendidos",
        discovery3Desc: "La plataforma puede identificar y mostrar las piezas de arte más populares basadas en datos de ventas, ayudando a resaltar el contenido de moda."
    }
};

export const content = { en, es };

export const codeBlocks = {
    createArtBody: `
// Sent by an authenticated user (Prixer)
{
  "title": "Caribbean Sunset",
  "description": "A beautiful sunset over the Caribbean sea.",
  "category": "Photography",
  "tags": ["sunset", "sea", "caribbean"], // Can also be a comma-separated string
  "exclusive": "standard",
  "comission": 15,
  "artType": "Foto",
  "prixerUsername": "johndoe",
  "userId": "60d0fe4f5311236168a109ca",
  "imageUrl": "https://your-public-bucket.s3.amazonaws.com/arte_procesado/...",
  "artLocation": "https://your-public-bucket.s3.amazonaws.com/arte_procesado/...",
  // ... other art model fields
}
`,
    createArtSuccessResponse: `
{
  "success": true,
  "message": "Arte creado con éxito.",
  "result": {
    "title": "Caribbean Sunset",
    "description": "A beautiful sunset over the Caribbean sea.",
    // ... all other art fields
    "_id": "66a01b2c3d4e5f6a7b8c9d0e"
  }
}
`,
    updateArtBody: `
// Sent by an authenticated Admin
{
  "title": "Caribbean Sunset (Edited)",
  "visible": false,
  "disabledReason": "Under review."
}
`,
    updateArtSuccessResponse: `
{
    "success": true,
    "message": "Arte actualizado.",
    "result": {
        "_id": "66a01b2c3d4e5f6a7b8c9d0e",
        "title": "Caribbean Sunset (Edited)",
        "visible": false,
        "disabledReason": "Under review.",
        // ... other fields
    }
}
`,
    deleteArtSuccessResponse: `{ "success": true, "message": "Arte eliminado." }`,
    readAllAdminSuccessResponse: `{ "success": true, "message": "Artes encontrados.", "result": [ /* Array of Art objects */ ] }`,
    readGalleryBody: `
{
  "text": "sunset", // Optional: search query
  "category": "Photography", // Optional: filter by category
  "username": "johndoe", // Optional: filter by prixer
  "itemsPerPage": 20 // Optional: number of items to return
}
`,
    readGallerySuccessResponse: `
{
  "success": true,
  "message": "Galería cargada.",
  "result": {
    "arts": [
      // ... array of Art objects
    ],
    "hasMore": true // boolean indicating if more results are available
  }
}
`,
    readByPrixerParams: `
// Example URL: /art/read-by-prixer/johndoe?page=1&limit=12&sortBy=createdAt&sortOrder=desc&category=Photography

- page (number, optional): The page number to retrieve. Default: 1.
- limit (number, optional): The number of items per page. Default: 10.
- sortBy (string, optional): Field to sort by. Allowed: 'createdAt', 'title', 'price'. Default: 'createdAt'.
- sortOrder (string, optional): Sort order. Allowed: 'asc', 'desc'. Default: 'desc'.
- category (string, optional): Filter by a specific category.
`,
    readByPrixerSuccessResponse: `
// PaginatedArtsResult
{
  "success": true,
  "message": "Artes por username recuperadas exitosamente.",
  "result": {
    "arts": [
      // ... array of Art objects for the current page
    ],
    "currentPage": 1,
    "totalPages": 5,
    "totalArts": 58,
    "hasNextPage": true
  }
}
`,
    readByIdSuccessResponse: `{ "success": true, "message": "Arte encontrado.", "result": { /* Art object */ } }`,
    rankArtBody: `
{
  "points": 100,
  "certificate": {
    "code": "XYZ",
    "serial": 12345,
    "sequence": 1
  }
}
`
};