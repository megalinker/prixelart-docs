// This file holds all the translatable content for the ApiAdmin page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Admin & Permissions",
        description: "This section details the API endpoints for managing administrator accounts and their associated permissions (roles).",
        authNote: "Authentication: All endpoints require an authenticated admin session via an `HttpOnly` cookie named `adminToken`, which is automatically set upon successful login. Requests without this cookie will fail with a `401 Unauthorized` error.",

        authSectionTitle: "Admin Authentication",
        loginTitle: "Admin Login",
        loginDesc: "Authenticates an administrator and sets the `adminToken` session cookie. It returns the permissions object for the authenticated user. This endpoint does not require prior authentication.",
        checkAuthTitle: "Check Authentication Status",
        checkAuthDesc: "Verifies the current admin's session cookie and returns their permissions. Useful for initializing frontend sessions.",
        logoutTitle: "Admin Logout",
        logoutAlert: "Note: The controller for this endpoint exists, but the route is not defined in the provided `adminRoutes.ts`. Assuming a standard route like `/admin/logout`.",
        logoutDesc: "Logs out the current administrator by clearing the `adminToken` cookie.",

        crudSectionTitle: "Admin Account Management (CRUD)",
        createAdminTitle: "Create Admin",
        createAdminDesc: "Creates a new administrator account. All fields in the body are required.",
        readAllAdminTitle: "Read All Admins",
        readAllAdminDesc: "Retrieves a list of all administrator accounts, excluding passwords.",
        readByUsernameTitle: "Read Admin by Username",
        readByUsernameDesc: "Retrieves a single administrator's details by their username.",
        updateAdminTitle: "Update Admin",
        updateAdminDesc: "Updates an existing administrator's details. All fields in the body are optional.",
        deleteAdminTitle: "Delete Admin",
        deleteAdminDesc: "Permanently deletes an administrator account.",
        getSellersTitle: "Get All Sellers",
        getSellersDesc: "Retrieves a list of full names for all admins marked as sellers (`isSeller: true`).",
        getSellersAlert: "This endpoint is public and does not require authentication.",

        permissionsSectionTitle: "Permissions Role Management (CRUD)",
        createPermissionTitle: "Create Permissions Role",
        createPermissionDesc: "Creates a new permissions role (e.g., \"Ventas\", \"Contenido\"). The `area` field must be unique.",
        readAllRolesTitle: "Read All Roles",
        readAllRolesDesc: "Retrieves a list of all available permission roles.",
        readAllRolesAlert: "This endpoint is accessible to any authenticated admin. No specific permission is required beyond a valid login session.",
        readRoleByIdTitle: "Read Role by ID",
        readRoleByIdDesc: "Retrieves a single permission role by its MongoDB ObjectId.",
        updateRoleTitle: "Update Role",
        updateRoleDesc: "Updates an existing permission role. The request body should contain a partial `PermissionsV2` object with the fields to be changed.",
        deleteRoleTitle: "Delete Role",
        deleteRoleDesc: "Permanently deletes a permission role.",

        labels: {
            reqBody: "Request Body:",
            reqBodyPartial: "Request Body (Partial Admin object):",
            reqBodyFull: "Request Body (Full PermissionsV2 object):",
            successResponse: "Success Response (200):",
            permissionRequired: "Permission Required:",
            errorResponses: "Possible Error Responses:",
            error400Login: "400 Bad Request: Incorrect email or password.",
            error401Auth: "401 Unauthorized: The `adminToken` cookie is missing or invalid.",
            error403: "403 Forbidden: You do not have the required permission.",
            error400Exists: "400 Bad Request: Username or email already exists.",
            error404NotFound: "404 Not Found: If no admin with the given username exists.",
            error400InvalidId: "400 Bad Request: Invalid ID format.",
            error404RoleNotFound: "404 Not Found: Role with the specified ID does not exist."
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Admin & Role Management",
        description: "This module is the control center for managing your internal team's access to the Prixelart administrative panel. It ensures that staff members can only see and interact with the parts of the system relevant to their responsibilities.",

        staffSectionTitle: "Staff Account Management",
        staffSectionDesc: "This feature allows you to create and manage the individual accounts for each member of your staff who needs access to the admin panel.",
        addStaffTitle: "Adding New Staff",
        addStaffDesc: "You can create a new administrator account by providing their name, email, and a temporary password. Crucially, you must also assign them to a 'Role' or 'Area', which determines their permissions.",
        updateStaffTitle: "Updating and Removing Staff",
        updateStaffDesc: "As your team changes, you can update an administrator's details or permanently remove their account if they no longer work with the company.",
        manageSellersTitle: "Managing Sellers",
        manageSellersDesc: "Certain staff members can be designated as 'Sellers'. This flag is used in sales reports to track performance and associate manually created orders with a specific salesperson.",

        roleSectionTitle: "Role & Permission Management",
        roleSectionDesc: "The core of the security model is the concept of Roles. A role is a collection of specific permissions that can be assigned to one or more staff members.",
        roleAlert: "Key Concept: A role defines what a staff member is *allowed* to do. This ensures data security and that employees only have access to the tools they need for their job.",
        roleExampleDesc: "You can create and customize roles with granular control. For example:",
        salesRoleTitle: "Sales Role",
        salesRoleDesc: "Can be granted permission to create new orders, view all customer data, and access sales analytics, but might be restricted from editing product details or artist profiles.",
        productionRoleTitle: "Production Role",
        productionRoleDesc: "Can be allowed to update the status of an order (e.g., from 'Production' to 'Shipped'), but cannot see sensitive financial data or create new products.",
        contentRoleTitle: "Content Role",
        contentRoleDesc: "Can be permitted to manage artist profiles, approve new artwork for the gallery, and update testimonials, but cannot view any order or customer information.",
        masterRoleTitle: "Master Role",
        masterRoleDesc: "Has unrestricted access to all features, including the ability to create new roles and manage other staff accounts. This role should be reserved for top-level administrators."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Admin y Permisos",
        description: "Esta sección detalla los endpoints de la API para gestionar cuentas de administrador y sus permisos (roles) asociados.",
        authNote: "Autenticación: Todos los endpoints requieren una sesión de administrador autenticada a través de una cookie `HttpOnly` llamada `adminToken`, que se establece automáticamente tras un inicio de sesión exitoso. Las solicitudes sin esta cookie fallarán con un error `401 Unauthorized`.",

        authSectionTitle: "Autenticación de Administrador",
        loginTitle: "Inicio de Sesión de Administrador",
        loginDesc: "Autentica a un administrador y establece la cookie de sesión `adminToken`. Devuelve el objeto de permisos para el usuario autenticado. Este endpoint no requiere autenticación previa.",
        checkAuthTitle: "Verificar Estado de Autenticación",
        checkAuthDesc: "Verifica la cookie de sesión del administrador actual y devuelve sus permisos. Útil para inicializar sesiones en el frontend.",
        logoutTitle: "Cerrar Sesión de Administrador",
        logoutAlert: "Nota: El controlador para este endpoint existe, pero la ruta no está definida en el archivo `adminRoutes.ts`. Se asume una ruta estándar como `/admin/logout`.",
        logoutDesc: "Cierra la sesión del administrador actual limpiando la cookie `adminToken`.",

        crudSectionTitle: "Gestión de Cuentas de Administrador (CRUD)",
        createAdminTitle: "Crear Administrador",
        createAdminDesc: "Crea una nueva cuenta de administrador. Todos los campos en el cuerpo son requeridos.",
        readAllAdminTitle: "Leer Todos los Administradores",
        readAllAdminDesc: "Recupera una lista de todas las cuentas de administrador, excluyendo las contraseñas.",
        readByUsernameTitle: "Leer Administrador por Nombre de Usuario",
        readByUsernameDesc: "Recupera los detalles de un único administrador por su nombre de usuario.",
        updateAdminTitle: "Actualizar Administrador",
        updateAdminDesc: "Actualiza los detalles de un administrador existente. Todos los campos en el cuerpo son opcionales.",
        deleteAdminTitle: "Eliminar Administrador",
        deleteAdminDesc: "Elimina permanentemente una cuenta de administrador.",
        getSellersTitle: "Obtener Todos los Vendedores",
        getSellersDesc: "Recupera una lista de nombres completos para todos los administradores marcados como vendedores (`isSeller: true`).",
        getSellersAlert: "Este endpoint es público y no requiere autenticación.",

        permissionsSectionTitle: "Gestión de Roles y Permisos (CRUD)",
        createPermissionTitle: "Crear Rol de Permisos",
        createPermissionDesc: "Crea un nuevo rol de permisos (p. ej., \"Ventas\", \"Contenido\"). El campo `area` debe ser único.",
        readAllRolesTitle: "Leer Todos los Roles",
        readAllRolesDesc: "Recupera una lista de todos los roles de permisos disponibles.",
        readAllRolesAlert: "Este endpoint es accesible para cualquier administrador autenticado. No se requiere un permiso específico más allá de una sesión de inicio de sesión válida.",
        readRoleByIdTitle: "Leer Rol por ID",
        readRoleByIdDesc: "Recupera un único rol de permisos por su ObjectId de MongoDB.",
        updateRoleTitle: "Actualizar Rol",
        updateRoleDesc: "Actualiza un rol de permisos existente. El cuerpo de la solicitud debe contener un objeto `PermissionsV2` parcial con los campos a cambiar.",
        deleteRoleTitle: "Eliminar Rol",
        deleteRoleDesc: "Elimina permanentemente un rol de permisos.",

        labels: {
            reqBody: "Cuerpo de la Solicitud:",
            reqBodyPartial: "Cuerpo de la Solicitud (Objeto Admin parcial):",
            reqBodyFull: "Cuerpo de la Solicitud (Objeto PermissionsV2 completo):",
            successResponse: "Respuesta Exitosa (200):",
            permissionRequired: "Permiso Requerido:",
            errorResponses: "Posibles Respuestas de Error:",
            error400Login: "400 Bad Request: Correo o contraseña incorrectos.",
            error401Auth: "401 Unauthorized: La cookie `adminToken` falta o es inválida.",
            error403: "403 Forbidden: No tienes el permiso requerido.",
            error400Exists: "400 Bad Request: El nombre de usuario o el correo ya existen.",
            error404NotFound: "404 Not Found: Si no existe un administrador con el nombre de usuario dado.",
            error400InvalidId: "400 Bad Request: Formato de ID inválido.",
            error404RoleNotFound: "404 Not Found: El rol con el ID especificado no existe."
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Gestión de Admin y Roles",
        description: "Este módulo es el centro de control para gestionar el acceso de su equipo interno al panel administrativo de Prixelart. Asegura que los miembros del personal solo puedan ver e interactuar con las partes del sistema relevantes para sus responsabilidades.",

        staffSectionTitle: "Gestión de Cuentas de Personal",
        staffSectionDesc: "Esta función le permite crear y gestionar las cuentas individuales para cada miembro de su personal que necesite acceso al panel de administración.",
        addStaffTitle: "Añadir Nuevo Personal",
        addStaffDesc: "Puede crear una nueva cuenta de administrador proporcionando su nombre, correo electrónico y una contraseña temporal. De manera crucial, también debe asignarlos a un 'Rol' o 'Área', lo que determina sus permisos.",
        updateStaffTitle: "Actualizar y Eliminar Personal",
        updateStaffDesc: "A medida que su equipo cambia, puede actualizar los detalles de un administrador o eliminar permanentemente su cuenta si ya no trabajan con la empresa.",
        manageSellersTitle: "Gestionar Vendedores",
        manageSellersDesc: "Ciertos miembros del personal pueden ser designados como 'Vendedores'. Esta marca se utiliza en los informes de ventas para rastrear el rendimiento y asociar pedidos creados manualmente con un vendedor específico.",

        roleSectionTitle: "Gestión de Roles y Permisos",
        roleSectionDesc: "El núcleo del modelo de seguridad es el concepto de Roles. Un rol es una colección de permisos específicos que se pueden asignar a uno o más miembros del personal.",
        roleAlert: "Concepto Clave: Un rol define lo que un miembro del personal tiene *permitido* hacer. Esto garantiza la seguridad de los datos y que los empleados solo tengan acceso a las herramientas que necesitan para su trabajo.",
        roleExampleDesc: "Puede crear y personalizar roles con control granular. Por ejemplo:",
        salesRoleTitle: "Rol de Ventas",
        salesRoleDesc: "Se le puede otorgar permiso para crear nuevos pedidos, ver todos los datos de los clientes y acceder a análisis de ventas, pero podría tener restringida la edición de detalles de productos o perfiles de artistas.",
        productionRoleTitle: "Rol de Producción",
        productionRoleDesc: "Se le puede permitir actualizar el estado de un pedido (p. ej., de 'Producción' a 'Enviado'), pero no puede ver datos financieros sensibles ni crear nuevos productos.",
        contentRoleTitle: "Rol de Contenido",
        contentRoleDesc: "Se le puede permitir gestionar perfiles de artistas, aprobar nuevas obras de arte para la galería y actualizar testimonios, pero no puede ver ninguna información de pedidos o clientes.",
        masterRoleTitle: "Rol Maestro",
        masterRoleDesc: "Tiene acceso sin restricciones a todas las funciones, incluida la capacidad de crear nuevos roles y gestionar otras cuentas de personal. Este rol debe reservarse para los administradores de más alto nivel."
    }
};

export const content = { en, es };

export const codeBlocks = {
    adminLoginBody: `
{
  "email": "admin@example.com",
  "password": "securepassword123"
}
`,
    adminLoginSuccess: `
{
  "success": true,
  "message": "Login exitoso.",
  "result": {
    "_id": "60d0fe4f5311236168a109ca",
    "area": "Master",
    "admins": { "createAdmin": true, "readAdmins": true, ... },
    "orders": { "create": true, "readAllOrders": true, ... },
    // ... complete PermissionsV2 object
  }
}
`,
    adminLogoutSuccess: `
{
  "success": true,
  "message": "Logged Out Successfully"
}
`,
    createAdminBody: `
{
  "firstname": "Jane",
  "lastname": "Doe",
  "username": "janedoe",
  "area": "Ventas",
  "phone": "1234567890",
  "email": "jane.doe@example.com",
  "password": "newAdminPassword!",
  "isSeller": true
}
`,
    createAdminSuccess: `
{
  "success": true,
  "message": "Registro exitoso.",
  "result": {
    "_id": "60d0fe4f5311236168a109cb",
    "firstname": "Jane",
    "lastname": "Doe",
    "username": "janedoe",
    "area": "Ventas",
    ...
    // Note: The password field is not returned
  }
}
`,
    updateAdminBody: `
{
  "firstname": "Jane",
  "lastname": "Smith",
  "area": "Master",
  "isSeller": false,
  "password": "optionalNewPassword"
}
`,
    getSellersSuccess: `
{
  "success": true,
  "message": "Se encontraron vendedores",
  "result": [
    "John Doe",
    "Jane Smith"
  ]
}
`,
    createPermissionsBody: `
{
  "area": "Contenido",
  "admins": { "createAdmin": false, ... },
  "art": { "artBan": true, "updateArt": true, ... },
  // ... complete PermissionsV2 object
}
`,
};