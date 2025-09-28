const en = {
    dev: {
        title: "Admin Authentication & Permissions",
        description: "These two collections, <strong>`admin`</strong> and <strong>`permissions`</strong>, work together to power the administrative panel's security and Role-Based Access Control (RBAC). The `admin` collection defines <strong>who</strong> can log in, while the `permissions` collection defines <strong>what</strong> they are allowed to do.",
        keyRelationship: "<strong>Key Relationship:</strong> An admin's access is determined by their <code>area</code> field. This string value (e.g., \"Ventas\") directly maps to the <code>area</code> field in a single document within the `permissions` collection, effectively assigning them a role.",
        
        adminCollectionTitle: "The `admin` Collection",
        adminCollectionDesc: "This collection stores the credentials and profile information for each administrator. See: <code>admin/adminModel.ts</code>",
        
        permissionsCollectionTitle: "The `permissions` Collection",
        permissionsCollectionDesc: "This collection defines the roles. Each document represents a role (e.g., \"Master\", \"Ventas\") and contains a detailed object of boolean flags that grant or deny access to specific API actions. See: <code>admin/permissionsModel.ts</code>",
        viewSchema: "View Full `PermissionsV2` Schema",

        implementationTitle: "Implementation in Practice",
        implementationDesc: "The system uses middleware to transparently handle authorization on protected routes.",
        
        authFlowTitle: "Authentication Flow",
        authFlowStep1: "1. An admin logs in via the `/admin/login` endpoint.",
        authFlowStep2: "2. On successful authentication, a secure, httpOnly JWT cookie (`adminToken`) is set.",
        authFlowStep3: "3. For subsequent requests to protected routes, the `ensureAuthenticated` middleware runs.",
        authFlowStep4: "4. This middleware verifies the JWT, retrieves the admin's ID, and calls the `getPermissions` service.",
        authFlowStep5: "5. `getPermissions` finds the admin's document, reads their `area`, and fetches the corresponding role document from the `permissions` collection.",
        authFlowStep6: "6. The entire permissions object is attached to the request as `req.permissions`.",

        controllerCheckTitle: "Controller-Level Permission Check",
        controllerCheckDesc: "Inside a controller, you can then check for a specific permission before executing any logic. This provides granular control over every action.",

        endpointsTitle: "Key Endpoints & Services",
        endpointsDesc: "The following API routes and service functions are used to manage admins and their permissions.",
        adminManagementTitle: "Admin Management:",
        permissionManagementTitle: "Permission (Role) Management:",

        labels: {
            field: "Field Name",
            type: "Type",
            required: "Required",
            example: "Example",
            description: "Description"
        },

        adminSchema: {
            id: "Unique MongoDB identifier.",
            firstname: "Admin's first name.",
            lastname: "Admin's last name.",
            username: "Unique username for the admin.",
            email: "Unique email address, used for login.",
            password: "Bcrypt-hashed password.",
            area: "The name of the permission role. This links to the <code>permissions</code> collection.",
            isSeller: "Flag to identify sellers for reports and order assignment.",
            phone: "Admin's contact phone number."
        }
    }
};

const es = {
    dev: {
        title: "Autenticación y Permisos de Administrador",
        description: "Estas dos colecciones, <strong>`admin`</strong> y <strong>`permissions`</strong>, trabajan juntas para potenciar la seguridad del panel administrativo y el Control de Acceso Basado en Roles (RBAC). La colección `admin` define <strong>quién</strong> puede iniciar sesión, mientras que la colección `permissions` define <strong>qué</strong> se les permite hacer.",
        keyRelationship: "<strong>Relación Clave:</strong> El acceso de un administrador está determinado por su campo <code>area</code>. Este valor de texto (p. ej., \"Ventas\") se mapea directamente al campo <code>area</code> en un único documento dentro de la colección `permissions`, asignándole efectivamente un rol.",

        adminCollectionTitle: "La Colección `admin`",
        adminCollectionDesc: "Esta colección almacena las credenciales y la información de perfil de cada administrador. Ver: <code>admin/adminModel.ts</code>",
        
        permissionsCollectionTitle: "La Colección `permissions`",
        permissionsCollectionDesc: "Esta colección define los roles. Cada documento representa un rol (p. ej., \"Master\", \"Ventas\") y contiene un objeto detallado de banderas booleanas que otorgan o deniegan el acceso a acciones específicas de la API. Ver: <code>admin/permissionsModel.ts</code>",
        viewSchema: "Ver Esquema Completo de `PermissionsV2`",

        implementationTitle: "Implementación en la Práctica",
        implementationDesc: "El sistema utiliza middleware para manejar de forma transparente la autorización en las rutas protegidas.",
        
        authFlowTitle: "Flujo de Autenticación",
        authFlowStep1: "1. Un administrador inicia sesión a través del endpoint `/admin/login`.",
        authFlowStep2: "2. Tras una autenticación exitosa, se establece una cookie JWT segura y httpOnly (`adminToken`).",
        authFlowStep3: "3. Para solicitudes posteriores a rutas protegidas, se ejecuta el middleware `ensureAuthenticated`.",
        authFlowStep4: "4. Este middleware verifica el JWT, recupera el ID del administrador y llama al servicio `getPermissions`.",
        authFlowStep5: "5. `getPermissions` encuentra el documento del administrador, lee su `area` y obtiene el documento de rol correspondiente de la colección `permissions`.",
        authFlowStep6: "6. El objeto completo de permisos se adjunta a la solicitud como `req.permissions`.",

        controllerCheckTitle: "Verificación de Permisos a Nivel de Controlador",
        controllerCheckDesc: "Dentro de un controlador, se puede verificar un permiso específico antes de ejecutar cualquier lógica. Esto proporciona un control granular sobre cada acción.",

        endpointsTitle: "Endpoints y Servicios Clave",
        endpointsDesc: "Las siguientes rutas de API y funciones de servicio se utilizan para gestionar los administradores y sus permisos.",
        adminManagementTitle: "Gestión de Administradores:",
        permissionManagementTitle: "Gestión de Permisos (Roles):",

        labels: {
            field: "Nombre del Campo",
            type: "Tipo",
            required: "Requerido",
            example: "Ejemplo",
            description: "Descripción"
        },
        
        adminSchema: {
            id: "Identificador único de MongoDB.",
            firstname: "Nombre del administrador.",
            lastname: "Apellido del administrador.",
            username: "Nombre de usuario único para el administrador.",
            email: "Dirección de correo electrónico única, utilizada para iniciar sesión.",
            password: "Contraseña hasheada con Bcrypt.",
            area: "El nombre del rol de permisos. Esto enlaza con la colección <code>permissions</code>.",
            isSeller: "Bandera para identificar a los vendedores para informes y asignación de pedidos.",
            phone: "Número de teléfono de contacto del administrador."
        }
    }
};

export const content = { en, es };

export const codeBlocks = {
    fullPermissionsV2Schema: `
export interface PermissionsV2 {
  _id?: ObjectId
  area: string
  admins: {
    createAdmin: boolean
    createAdminRole: boolean
    deleteAdmin: boolean
    deleteAdminRole: boolean
    readAdmins: boolean
    readAdminRoles: boolean
    updateAdmin: boolean
    updateAdminRole: boolean
  }
  announcement: {
    createAnnouncement: boolean
    readAnnouncements: boolean
    updateAnnouncement: boolean
    deleteAnnouncement: boolean
    archiveAnnouncement: boolean
    enableAnnouncement: boolean 
  } 
  art: {
    artBan: boolean
    createArt: boolean
    readAllArts: boolean
    updateArt: boolean
    deleteArt: boolean
  }
  discounts: {
    createDiscount: boolean
    deleteDiscount: boolean
    readAllDiscounts: boolean
    updateDiscount: boolean
    useDiscount: boolean
  }
  movements: {
    createWallet: boolean
    createMovement: boolean
    deleteMovement: boolean
    reverseMovement: boolean
    readAllMovements: boolean
    readMovementsByPrixer: boolean
    updateMovement: boolean
  }
  orders: {
    archiveOrder: boolean
    create: boolean
    deleteOrder: boolean
    downloadData: boolean
    readAllOrders: boolean
    readHistory: boolean
    readOrderDetails: boolean
    readPayDetails: boolean
    updateDetails: boolean
    updateGeneralStatus: boolean
    updateItem: boolean
    updateItemPrice: boolean
    updateItemStatus: boolean
    updatePayDetails: boolean
    updatePayStatus: boolean
    updateSeller: boolean
  }
  paymentMethods: {
    createPaymentMethod: boolean
    deletePaymentMethod: boolean
    readAllPaymentMethod: boolean
    updatePaymentMethod: boolean
  }
  preferences: {
    createBanner: boolean
    deleteBanner: boolean
    readAllBanners: boolean
    updateArtBestSellers: boolean
    updateBanner: boolean
    updateBestSellers: boolean
    updateDollarValue: boolean
    updateTermsAndCo: boolean
  }
  products: {
    createProduct: boolean
    createVariant: boolean
    deleteProduct: boolean
    deleteVariant: boolean
    downloadData: boolean
    loadData: boolean
    readAllProducts: boolean
    updateImages: boolean
    updateMockup: boolean
    updateProduct: boolean
    updateVariant: boolean
  }
  shippingMethod: {
    createShippingMethod: boolean
    deleteShippingMethod: boolean
    readAllShippingMethod: boolean
    updateShippingMethod: boolean
  }
  surcharges: {
    createSurcharge: boolean
    deleteSurcharge: boolean
    readAllSurcharges: boolean
    updateSurcharge: boolean
    useSurcharge: boolean
  }
  testimonials: {
    createTestimonial: boolean
    deleteTestimonial: boolean
    readTestimonials: boolean
    updateTestimonial: boolean
  }
  users: {
    banConsumer: boolean
    banPrixer: boolean
    banUser: boolean
    promoteToPrixer: boolean
    createConsumer: boolean
    deleteConsumer: boolean
    deleteUser: boolean
    readAllUsers: boolean
    readPrixerBalance: boolean
    setPrixerBalance: boolean
    updatePrixer: boolean
    updateUser: boolean
  }
}
`,
    permissionCheckExample: `
// From: account/accountControllers.ts

export const createAccount = async (req, res, next) => {
  try {
    // This is the RBAC check in action
    if (!req.permissions?.movement.createWallet) {
      res.send({
        success: false,
        message: "No tienes permiso para crear Billeteras.",
      });
      return;
    }
    
    // ... rest of the controller logic
  } catch (e) {
    next(e);
  }
}
`
};