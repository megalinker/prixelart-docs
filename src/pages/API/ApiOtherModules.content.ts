const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Testimonials",
        description: "This section provides detailed documentation for the Testimonials API, a supplementary module within the Prixelart ecosystem.",

        apiSectionTitle: "Testimonials API",
        apiSectionDesc: "The Testimonials API manages the content displayed in testimonial sections of the website. It allows administrators to create, manage, and order testimonials to showcase positive feedback from clients, artists (Prixers), and partners.",

        generalInfoTitle: "General Information",
        authInfo: "All POST, PUT, and DELETE endpoints require administrator authentication. The user's permissions are checked against the required permission for the action.",
        errorInfo: "Failed requests will return a standard JSON object: { success: false, message: 'Error description' }.",
        fileUploadAlert: "<strong>File Uploads for Avatars:</strong> Creating or updating a testimonial with a new avatar requires a file upload to the TUS server first. The server then uses the URL from the upload session. The avatar URL is not passed directly in the JSON body.",

        modelTitle: "The Testimonial Model",

        createTitle: "Create Testimonial",
        createDesc: "Creates a new testimonial. The server automatically assigns it the last position in the display order.",

        readAllTitle: "Read All Testimonials",
        readAllDesc: "Retrieves a list of all testimonials, sorted by their `position`. This endpoint is public and is used to display testimonials on the frontend.",

        readByIdTitle: "Read Testimonial by ID",
        readByIdDesc: "Retrieves a single testimonial by its MongoDB ObjectId. This is primarily for admin use when editing a specific entry.",

        updateTitle: "Update Testimonial",
        updateDesc: "Updates the details of an existing testimonial. Any fields included in the body will be updated. Omitted fields will remain unchanged.",

        updateOrderTitle: "Update Testimonial Order",
        updateOrderDesc: "Reorders all testimonials based on the provided array of ObjectIds. The server will update the `position` field of each testimonial to match its index in the array.",

        deleteTitle: "Delete Testimonial",
        deleteDesc: "Permanently deletes a testimonial. After deletion, the API automatically re-calculates and updates the `position` of the remaining testimonials to fill the gap.",

        labels: {
            permissionRequired: "Permission Required:",
            reqBody: "Request Body:",
            reqBodyPartial: "Request Body (Partial Testimonial object):",
            success201: "Successful Response (201 Created):",
            success200: "Successful Response (200 OK):",
            potentialErrors: "Potential Errors:",
            error400: "400 Bad Request: Required fields are missing or an avatar was not uploaded to the session first.",
            error403: "403 Forbidden: User does not have the required permission.",
            error404: "404 Not Found: No testimonial exists with the provided ID.",
            error400Order: "400 Bad Request: The `orderedIds` field is missing, not an array, or contains invalid ObjectIds."
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Testimonials",
        description: "This module allows administrators to manage the customer, artist, and partner testimonials displayed on the public website. Featuring positive feedback is a powerful marketing tool that builds trust and provides social proof for potential customers.",

        manageSectionTitle: "Managing Testimonials",
        manageSectionDesc: "The admin panel provides full control over the testimonials shown on the site. The typical workflow includes adding, ordering, and curating content.",

        addTitle: "Adding a New Testimonial",
        addDesc: "An admin can create a new testimonial by providing the person's name, their quote, their role (e.g., 'Client', 'Artist'), and an avatar image. New testimonials are automatically added to the bottom of the list.",
        editTitle: "Editing a Testimonial",
        editDesc: "Existing testimonials can be easily updated to correct typos, change a person's title, or update their avatar.",
        orderTitle: "Changing the Display Order",
        orderDesc: "To highlight the most impactful quotes, admins can reorder the testimonials. This is typically done via a drag-and-drop interface in the admin panel, allowing you to move the best ones to the top.",
        hideTitle: "Hiding and Deleting Testimonials",
        hideDesc: "You have two options for removing a testimonial. You can temporarily hide it from the public site using the 'visibility' toggle, which keeps it in the system for future use. Alternatively, you can permanently delete it.",

        infoSectionTitle: "Testimonial Information",
        infoSectionDesc: "Each testimonial has the following fields that can be managed in the admin panel:",
        infoType: "Type",
        infoTypeDesc: "A category for the testimonial, such as 'Client', 'Artist', or 'Partner'.",
        infoName: "Name",
        infoNameDesc: "The full name of the person giving the feedback.",
        infoQuote: "Quote",
        infoQuoteDesc: "The actual text content of the testimonial.",
        infoAvatar: "Avatar",
        infoAvatarDesc: "A profile picture or image for the person.",
        infoFooter: "Footer",
        infoFooterDesc: "An optional line of text that appears below the name, often used for a job title or company.",
        infoVisibility: "Visibility",
        infoVisibilityDesc: "An on/off switch to control whether the testimonial is visible on the live website.",
        infoAlert: "The display order is managed separately from these fields, allowing you to arrange testimonials in any order you see fit."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Testimonios",
        description: "Esta sección proporciona documentación detallada para la API de Testimonios, un módulo complementario dentro del ecosistema de Prixelart.",

        apiSectionTitle: "API de Testimonios",
        apiSectionDesc: "La API de Testimonios gestiona el contenido que se muestra en las secciones de testimonios del sitio web. Permite a los administradores crear, gestionar y ordenar testimonios para mostrar comentarios positivos de clientes, artistas (Prixers) y socios.",

        generalInfoTitle: "Información General",
        authInfo: "Todos los endpoints POST, PUT y DELETE requieren autenticación de administrador. Los permisos del usuario se verifican contra el permiso requerido para la acción.",
        errorInfo: "Las solicitudes fallidas devolverán un objeto JSON estándar: { success: false, message: 'Descripción del error' }.",
        fileUploadAlert: "<strong>Carga de Archivos para Avatares:</strong> Crear o actualizar un testimonio con un nuevo avatar requiere primero una carga de archivo al servidor TUS. El servidor luego utiliza la URL de la sesión de carga. La URL del avatar no se pasa directamente en el cuerpo JSON.",

        modelTitle: "El Modelo de Testimonio",

        createTitle: "Crear Testimonio",
        createDesc: "Crea un nuevo testimonio. El servidor le asigna automáticamente la última posición en el orden de visualización.",

        readAllTitle: "Leer Todos los Testimonios",
        readAllDesc: "Recupera una lista de todos los testimonios, ordenados por su `position`. Este endpoint es público y se utiliza para mostrar testimonios en el frontend.",

        readByIdTitle: "Leer Testimonio por ID",
        readByIdDesc: "Recupera un único testimonio por su ObjectId de MongoDB. Se utiliza principalmente por administradores al editar una entrada específica.",

        updateTitle: "Actualizar Testimonio",
        updateDesc: "Actualiza los detalles de un testimonio existente. Cualquier campo incluido en el cuerpo será actualizado. Los campos omitidos permanecerán sin cambios.",

        updateOrderTitle: "Actualizar Orden de Testimonios",
        updateOrderDesc: "Reordena todos los testimonios basándose en el array de ObjectIds proporcionado. El servidor actualizará el campo `position` de cada testimonio para que coincida con su índice en el array.",

        deleteTitle: "Eliminar Testimonio",
        deleteDesc: "Elimina permanentemente un testimonio. Después de la eliminación, la API recalcula y actualiza automáticamente la `position` de los testimonios restantes para llenar el vacío.",

        labels: {
            permissionRequired: "Permiso Requerido:",
            reqBody: "Cuerpo de la Solicitud:",
            reqBodyPartial: "Cuerpo de la Solicitud (Objeto Testimonial parcial):",
            success201: "Respuesta Exitosa (201 Creado):",
            success200: "Respuesta Exitosa (200 OK):",
            potentialErrors: "Errores Potenciales:",
            error400: "400 Solicitud Incorrecta: Faltan campos requeridos o no se subió un avatar a la sesión primero.",
            error403: "403 Prohibido: El usuario no tiene el permiso requerido.",
            error404: "404 No Encontrado: No existe ningún testimonio con el ID proporcionado.",
            error400Order: "400 Solicitud Incorrecta: El campo `orderedIds` falta, no es un array o contiene ObjectIds inválidos."
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Testimonios",
        description: "Este módulo permite a los administradores gestionar los testimonios de clientes, artistas y socios que se muestran en el sitio web público. Presentar comentarios positivos es una poderosa herramienta de marketing que genera confianza y proporciona prueba social para los clientes potenciales.",

        manageSectionTitle: "Gestión de Testimonios",
        manageSectionDesc: "El panel de administración proporciona control total sobre los testimonios que se muestran en el sitio. El flujo de trabajo típico incluye agregar, ordenar y curar contenido.",

        addTitle: "Añadir un Nuevo Testimonio",
        addDesc: "Un administrador puede crear un nuevo testimonio proporcionando el nombre de la persona, su cita, su rol (p. ej., 'Cliente', 'Artista') y una imagen de avatar. Los nuevos testimonios se añaden automáticamente al final de la lista.",
        editTitle: "Editar un Testimonio",
        editDesc: "Los testimonios existentes se pueden actualizar fácilmente para corregir errores tipográficos, cambiar el título de una persona o actualizar su avatar.",
        orderTitle: "Cambiar el Orden de Visualización",
        orderDesc: "Para destacar las citas más impactantes, los administradores pueden reordenar los testimonios. Esto se hace típicamente a través de una interfaz de arrastrar y soltar en el panel de administración, permitiéndole mover los mejores al principio.",
        hideTitle: "Ocultar y Eliminar Testimonios",
        hideDesc: "Tiene dos opciones para eliminar un testimonio. Puede ocultarlo temporalmente del sitio público usando el interruptor de 'visibilidad', que lo mantiene en el sistema para uso futuro. Alternativamente, puede eliminarlo permanentemente.",

        infoSectionTitle: "Información del Testimonio",
        infoSectionDesc: "Cada testimonio tiene los siguientes campos que se pueden gestionar en el panel de administración:",
        infoType: "Tipo",
        infoTypeDesc: "Una categoría para el testimonio, como 'Cliente', 'Artista' o 'Socio'.",
        infoName: "Nombre",
        infoNameDesc: "El nombre completo de la persona que da el testimonio.",
        infoQuote: "Cita",
        infoQuoteDesc: "El contenido de texto real del testimonio.",
        infoAvatar: "Avatar",
        infoAvatarDesc: "Una foto de perfil o imagen para la persona.",
        infoFooter: "Pie de página",
        infoFooterDesc: "Una línea de texto opcional que aparece debajo del nombre, a menudo utilizada para un cargo o empresa.",
        infoVisibility: "Visibilidad",
        infoVisibilityDesc: "Un interruptor de encendido/apagado para controlar si el testimonio es visible en el sitio web en vivo.",
        infoAlert: "El orden de visualización se gestiona por separado de estos campos, lo que le permite organizar los testimonios en el orden que considere adecuado."
    }
};

export const content = { en, es };

export const codeBlocks = {
    testimonialModel: `
interface Testimonial {
  _id?: ObjectId;
  type: string;        // e.g., "Prixer", "Client", "Partner"
  name: string;        // Name of the person or entity giving the testimonial
  value: string;       // The actual testimonial text content
  avatar: string;      // URL to the avatar image
  footer?: string;     // Optional text below the name (e.g., company, title)
  position: number;    // The display order, managed by the API
  status: boolean;     // Toggles visibility (true = visible, false = hidden)
}
`,
    createTestimonialBody: `
// Note: 'avatar' is handled via a file upload session, not in the body.
// The 'position' is assigned automatically by the server.
{
  "type": "Client",
  "name": "Maria Rodriguez",
  "value": "¡Los productos son de una calidad increíble! Totalmente recomendado.",
  "footer": "Compradora Verificada",
  "status": true
}
`,
    createTestimonialResponse: `
{
  "success": true,
  "message": "Testimonial created successfully.",
  "result": {
    "type": "Client",
    "name": "Maria Rodriguez",
    "value": "¡Los productos son de una calidad increíble! Totalmente recomendado.",
    "avatar": "https://your-cdn.com/path/to/avatar.jpg",
    "footer": "Compradora Verificada",
    "status": true,
    "position": 5, // Position assigned by the server
    "_id": "60d0fe4f5311236168a109ce"
  }
}
`,
    readAllResponse: `
{
  "success": true,
  "message": "Testimnonials found.",
  "result": [
    {
      "_id": "60d0fe4f5311236168a109ca",
      "type": "Prixer",
      "name": "Carlos Gomez",
      "value": "Una plataforma fantástica para artistas.",
      "avatar": "https://your-cdn.com/path/to/carlos.jpg",
      "position": 1,
      "status": true
    },
    // ... more testimonials
  ]
}
`,
    updateTestimonialBody: `
{
  "value": "¡Los productos son de una calidad increíble! El servicio al cliente también fue excelente. Totalmente recomendado.",
  "status": true
}
`,
    reorderTestimonialsBody: `
{
  "orderedIds": [
    "60d0fe4f5311236168a109ca", // ObjectId of the testimonial that should be first
    "60d0fe4f5311236168a109cd", // ObjectId of the testimonial that should be second
    "60d0fe4f5311236168a109cb"  // ...and so on
  ]
}
`,
    updateOrderResponse: `
{
  "success": true,
  "message": "Testimonial order updated successfully. 3 documents modified."
}
`,
    deleteResponse: `
{
  "success": true,
  "message": "Testimonial deleted successfully. 2 subsequent testimonials reordered.",
  "result": {
    // The deleted testimonial object is returned
    "_id": "60d0fe4f5311236168a109cd",
    // ...
    "position": 2 // Its position before deletion
  }
}
`
};