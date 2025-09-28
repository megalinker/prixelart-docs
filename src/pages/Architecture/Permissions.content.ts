const en = {
    // --- Dev Content ---
    dev: {
        title: "Permissions System (RBAC)",
        description: "The Prixelart admin panel uses a Role-Based Access Control (RBAC) system to manage what actions an administrator can perform. This ensures security and operational integrity by granting permissions based on an admin's role or \"area\" within the company.",
        
        architectureTitle: "Architectural Overview",
        architectureDesc: "The design philosophy is to decouple administrators from their specific permissions. Instead of storing a large permissions object inside each admin document, an admin is linked to a role (called an `area`) via a simple string. This `area` string then maps to a single, comprehensive permissions document.",
        architectureBenefit: "<strong>Benefits:</strong> Updating a role's permissions (e.g., giving all \"Sales\" staff access to a new feature) only requires updating one document in the `permissions` collection, and the change is instantly reflected for all admins in that `area`.",

        keyConceptsTitle: "Key Concepts",
        conceptAdminArea: "Admin `area`",
        conceptAdminAreaDesc: "Each document in the `admin` collection has an `area` field (e.g., 'Master', 'Ventas', 'Producción'). This string is the key that links an admin to their set of permissions.",
        conceptPermissionsDoc: "Permissions Document",
        conceptPermissionsDocDesc: "Each document in the `permissions` collection also has an `area` field that must match an admin's area. This document contains a detailed, nested object of boolean flags that define every possible action.",

        dataModelsTitle: "Data Models",
        dataModelsDesc: "Below are the TypeScript interfaces for the `PermissionsV2` and `Admin` models, highlighting the critical `area` field that connects them.",
        modelPermissions: "PermissionsV2 Model",
        modelAdmin: "Admin Model",

        flowTitle: "Authentication & Authorization Flow",
        flowStep1: "Step 1: Admin Login",
        flowStep1Desc: "An admin logs in via `/admin/login`. Upon success, a secure, HTTP-only cookie named `adminToken` containing a JWT is set in their browser.",
        flowStep2: "Step 2: Protected Route Access",
        flowStep2Desc: "The admin's browser automatically sends the `adminToken` cookie with every subsequent request to a protected route (e.g., `/product/create`).",
        flowStep3: "Step 3: `ensureAuthenticated` Middleware",
        flowStep3Desc: "This middleware intercepts the request. It verifies the JWT to get the admin's ID, finds their `area`, and fetches the corresponding permissions document from the database using the `getPermissions` service.",
        flowStep4: "Step 4: Permissions Injection",
        flowStep4Desc: "The fetched `PermissionsV2` object is attached to the Express `req` object as `req.permissions`.",
        flowStep5: "Step 5: Controller-Level Check",
        flowStep5Desc: "The final controller function now has access to `req.permissions` and performs a specific check (e.g., `if (!req.permissions.products.createProduct)`) before executing its core logic.",

        codeExamplesTitle: "Code Examples",
        exampleGetService: "The `getPermissions` Service",
        exampleGetServiceDesc: "This service function is the core of the authorization lookup, connecting an admin ID to their permissions.",
        exampleMiddleware: "The `ensureAuthenticated` Middleware",
        exampleMiddlewareDesc: "This middleware is applied to all protected admin routes to load and validate permissions for every request.",
        exampleControllerCheck: "Checking a Permission in a Controller",
        exampleControllerCheckDesc: "This is the final gatekeeper within the endpoint logic itself.",

        newPermissionGuideTitle: "Implementing a New Permission (Developer Guide)",
        newPermissionGuideDesc: "When adding a new feature that needs to be restricted, follow these steps:",
        guideStep1: "Update the Model",
        guideStep1Desc: "Add the new boolean flag to the `PermissionsV2` interface in `admin/permissionsModel.ts` under the appropriate category (e.g., add `exportData: boolean` under `products`).",
        guideStep2: "Update the Database",
        guideStep2Desc: "Manually (or via a migration script) update the documents in the `permissions` collection in your database. You must add the new field with a value of `true` or `false` to all existing role documents.",
        guideStep3: "Implement the Check",
        guideStep3Desc: "In the relevant controller function, add an `if` statement to check for your new permission: `if (!req.permissions?.products.exportData) { ... }`.",
        guideStep4: "Update Admin Panel UI",
        guideStep4Desc: "(Frontend) Use the permissions object (which is sent on login) to conditionally render the UI element (e.g., the 'Export' button) that triggers the new feature."
    },
    // --- Business Content ---
    business: {
        title: "Administrator Roles & Permissions",
        description: "To ensure security and operational efficiency, the Prixelart admin panel uses a role-based system. Each staff member is assigned a role that grants them access only to the tools and information necessary for their job.",
        
        whatAreRolesTitle: "What are Roles?",
        whatAreRolesDesc: "A \"Role\" (referred to as an \"Area\" in the system) is a pre-defined set of permissions. When a new administrator account is created, it must be assigned to one of these roles. This determines what they can see and do within the admin panel.",
        whatAreRolesAlert: "This system prevents accidental changes in unrelated departments and protects sensitive company and customer data.",
        
        availableRolesTitle: "Available Roles and Responsibilities",
        availableRolesDesc: "The following roles are currently defined in the system:",
        roleNameHeader: "Role Name (Area)",
        responsibilitiesHeader: "Primary Responsibilities",
        
        roleMaster: "Master",
        roleMasterDesc: "Has complete and unrestricted access to all platform features. This includes creating and managing other administrator accounts and their roles.",
        roleSales: "Sales (Ventas)",
        roleSalesDesc: "Manages the entire sales process. Can create new orders, update customer information, update payment statuses, and view sales analytics. Cannot modify products, site content, or admin accounts.",
        roleProduction: "Production (Producción)",
        roleProductionDesc: "Oversees the fulfillment process. Can update the status of individual order items (e.g., from \"Pending\" to \"In Production\") but cannot create new orders or access sensitive financial data.",
        roleContent: "Content (Contenido)",
        roleContentDesc: "Manages the platform's public-facing content. Can create and edit products, manage art submissions, update testimonials, and change homepage banners and other site preferences.",
        roleFinance: "Finance (Finanzas)",
        roleFinanceDesc: "Manages artist payouts and financial records. Can create wallet movements (deposits/withdrawals for Prixers), manage discounts/surcharges, and view financial reports.",

        managingRolesTitle: "Managing Roles & Admins",
        managingRolesDesc: "The creation of new roles and the modification of permissions within a role are highly sensitive operations.",
        managingRolesCreate: "Creating/Editing Roles",
        managingRolesCreateDesc: "Only administrators in the 'Master' role can create new roles or change the permissions for existing ones.",
        managingRolesAssign: "Assigning Admins",
        managingRolesAssignDesc: "Only 'Master' admins can create new administrator accounts and assign them to a specific role/area.",
        
        howItWorksTitle: "How It Works in Practice",
        howItWorksDesc: "When an administrator logs in, the system instantly identifies their assigned role. The user interface then adapts, hiding any pages, buttons, or data fields that they are not permitted to access. For example, a user in the \"Production\" role will not see the button to create a new product, ensuring they can focus on their tasks without distraction or risk of error."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Sistema de Permisos (RBAC)",
        description: "El panel de administración de Prixelart utiliza un sistema de Control de Acceso Basado en Roles (RBAC) para gestionar qué acciones puede realizar un administrador. Esto garantiza la seguridad y la integridad operativa al otorgar permisos basados en el rol o \"área\" de un administrador dentro de la empresa.",
        
        architectureTitle: "Resumen de la Arquitectura",
        architectureDesc: "La filosofía de diseño es desacoplar a los administradores de sus permisos específicos. En lugar de almacenar un gran objeto de permisos dentro de cada documento de administrador, un administrador se vincula a un rol (llamado `area`) a través de una simple cadena de texto. Esta cadena `area` luego se asigna a un único y completo documento de permisos.",
        architectureBenefit: "<strong>Beneficios:</strong> Actualizar los permisos de un rol (p. ej., dar a todo el personal de \"Ventas\" acceso a una nueva función) solo requiere actualizar un documento en la colección `permissions`, y el cambio se refleja instantáneamente para todos los administradores en esa `area`.",

        keyConceptsTitle: "Conceptos Clave",
        conceptAdminArea: "`area` del Admin",
        conceptAdminAreaDesc: "Cada documento en la colección `admin` tiene un campo `area` (p. ej., 'Master', 'Ventas', 'Producción'). Esta cadena de texto es la clave que vincula a un administrador con su conjunto de permisos.",
        conceptPermissionsDoc: "Documento de Permisos",
        conceptPermissionsDocDesc: "Cada documento en la colección `permissions` también tiene un campo `area` que debe coincidir con el área de un administrador. Este documento contiene un objeto anidado y detallado de banderas booleanas que definen cada acción posible.",

        dataModelsTitle: "Modelos de Datos",
        dataModelsDesc: "A continuación se presentan las interfaces de TypeScript para los modelos `PermissionsV2` y `Admin`, destacando el campo crítico `area` que los conecta.",
        modelPermissions: "Modelo PermissionsV2",
        modelAdmin: "Modelo Admin",

        flowTitle: "Flujo de Autenticación y Autorización",
        flowStep1: "Paso 1: Inicio de Sesión del Admin",
        flowStep1Desc: "Un administrador inicia sesión a través de `/admin/login`. Tras el éxito, se establece en su navegador una cookie segura y HTTP-only llamada `adminToken` que contiene un JWT.",
        flowStep2: "Paso 2: Acceso a Ruta Protegida",
        flowStep2Desc: "El navegador del administrador envía automáticamente la cookie `adminToken` con cada solicitud posterior a una ruta protegida (p. ej., `/product/create`).",
        flowStep3: "Paso 3: Middleware `ensureAuthenticated`",
        flowStep3Desc: "Este middleware intercepta la solicitud. Verifica el JWT para obtener el ID del administrador, encuentra su `area` y obtiene el documento de permisos correspondiente de la base de datos utilizando el servicio `getPermissions`.",
        flowStep4: "Paso 4: Inyección de Permisos",
        flowStep4Desc: "El objeto `PermissionsV2` obtenido se adjunta al objeto `req` de Express como `req.permissions`.",
        flowStep5: "Paso 5: Verificación a Nivel de Controlador",
        flowStep5Desc: "La función del controlador final ahora tiene acceso a `req.permissions` y realiza una verificación específica (p. ej., `if (!req.permissions.products.createProduct)`) antes de ejecutar su lógica principal.",

        codeExamplesTitle: "Ejemplos de Código",
        exampleGetService: "El Servicio `getPermissions`",
        exampleGetServiceDesc: "Esta función de servicio es el núcleo de la búsqueda de autorización, conectando el ID de un administrador con sus permisos.",
        exampleMiddleware: "El Middleware `ensureAuthenticated`",
        exampleMiddlewareDesc: "Este middleware se aplica a todas las rutas de administrador protegidas para cargar y validar los permisos en cada solicitud.",
        exampleControllerCheck: "Verificando un Permiso en un Controlador",
        exampleControllerCheckDesc: "Este es el guardián final dentro de la propia lógica del endpoint.",

        newPermissionGuideTitle: "Implementando un Nuevo Permiso (Guía para Desarrolladores)",
        newPermissionGuideDesc: "Al agregar una nueva función que necesita ser restringida, sigue estos pasos:",
        guideStep1: "Actualizar el Modelo",
        guideStep1Desc: "Agrega la nueva bandera booleana a la interfaz `PermissionsV2` en `admin/permissionsModel.ts` bajo la categoría apropiada (p. ej., agrega `exportData: boolean` en `products`).",
        guideStep2: "Actualizar la Base de Datos",
        guideStep2Desc: "Manualmente (o a través de un script de migración) actualiza los documentos en la colección `permissions` en tu base de datos. Debes agregar el nuevo campo con un valor de `true` o `false` a todos los documentos de roles existentes.",
        guideStep3: "Implementar la Verificación",
        guideStep3Desc: "En la función del controlador relevante, agrega una declaración `if` para verificar tu nuevo permiso: `if (!req.permissions?.products.exportData) { ... }`.",
        guideStep4: "Actualizar la Interfaz del Panel de Admin",
        guideStep4Desc: "(Frontend) Usa el objeto de permisos (que se envía al iniciar sesión) para renderizar condicionalmente el elemento de la interfaz (p. ej., el botón 'Exportar') que activa la nueva función."
    },
    // --- Business Content ---
    business: {
        title: "Roles y Permisos de Administrador",
        description: "Para garantizar la seguridad y la eficiencia operativa, el panel de administración de Prixelart utiliza un sistema basado en roles. A cada miembro del personal se le asigna un rol que le otorga acceso solo a las herramientas e información necesarias para su trabajo.",
        
        whatAreRolesTitle: "¿Qué son los Roles?",
        whatAreRolesDesc: "Un \"Rol\" (referido como un \"Área\" en el sistema) es un conjunto predefinido de permisos. Cuando se crea una nueva cuenta de administrador, se le debe asignar uno de estos roles. Esto determina lo que pueden ver y hacer dentro del panel de administración.",
        whatAreRolesAlert: "Este sistema previene cambios accidentales en departamentos no relacionados y protege los datos sensibles de la empresa y de los clientes.",
        
        availableRolesTitle: "Roles y Responsabilidades Disponibles",
        availableRolesDesc: "Los siguientes roles están definidos actualmente en el sistema:",
        roleNameHeader: "Nombre del Rol (Área)",
        responsibilitiesHeader: "Responsabilidades Principales",
        
        roleMaster: "Master",
        roleMasterDesc: "Tiene acceso completo y sin restricciones a todas las funciones de la plataforma. Esto incluye la creación y gestión de otras cuentas de administrador y sus roles.",
        roleSales: "Ventas",
        roleSalesDesc: "Gestiona todo el proceso de ventas. Puede crear nuevas órdenes, actualizar la información del cliente, actualizar los estados de pago y ver análisis de ventas. No puede modificar productos, contenido del sitio o cuentas de administrador.",
        roleProduction: "Producción",
        roleProductionDesc: "Supervisa el proceso de cumplimiento de pedidos. Puede actualizar el estado de los artículos individuales de un pedido (p. ej., de \"Pendiente\" a \"En Producción\") pero no puede crear nuevas órdenes ni acceder a datos financieros sensibles.",
        roleContent: "Contenido",
        roleContentDesc: "Gestiona el contenido público de la plataforma. Puede crear y editar productos, gestionar las obras de arte enviadas, actualizar testimonios y cambiar los banners de la página de inicio y otras preferencias del sitio.",
        roleFinance: "Finanzas",
        roleFinanceDesc: "Gestiona los pagos a los artistas y los registros financieros. Puede crear movimientos de billetera (depósitos/retiros para Prixers), gestionar descuentos/recargos y ver informes financieros.",

        managingRolesTitle: "Gestión de Roles y Administradores",
        managingRolesDesc: "La creación de nuevos roles y la modificación de permisos dentro de un rol son operaciones altamente sensibles.",
        managingRolesCreate: "Crear/Editar Roles",
        managingRolesCreateDesc: "Solo los administradores en el rol 'Master' pueden crear nuevos roles o cambiar los permisos para los existentes.",
        managingRolesAssign: "Asignar Administradores",
        managingRolesAssignDesc: "Solo los administradores 'Master' pueden crear nuevas cuentas de administrador y asignarlas a un rol/área específica.",
        
        howItWorksTitle: "Cómo Funciona en la Práctica",
        howItWorksDesc: "Cuando un administrador inicia sesión, el sistema identifica instantáneamente su rol asignado. La interfaz de usuario se adapta, ocultando cualquier página, botón o campo de datos al que no tengan permiso de acceso. Por ejemplo, un usuario en el rol de \"Producción\" no verá el botón para crear un nuevo producto, asegurando que puedan concentrarse en sus tareas sin distracciones ni riesgo de error."
    }
};

export const content = { en, es };

export const codeBlocks = {
    permissionsV2Model: `
// --- File: admin/permissionsModel.ts ---

export interface PermissionsV2 {
  _id?: ObjectId
  area: string // e.g., "Master", "Ventas", "Producción"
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
  orders: {
    create: boolean
    readAllOrders: boolean
    updateGeneralStatus: boolean
    // ... more order-related permissions
  }
  products: {
    createProduct: boolean
    readAllProducts: boolean
    updateProduct: boolean
    // ... more product-related permissions
  }
  // ... other categories like 'art', 'users', 'movements', etc.
}
`,
    adminModel: `
// --- File: admin/adminModel.ts ---

export interface Admin {
  _id?: ObjectId;
  firstname: string;
  lastname:string;
  username: string;
  area: string; // This 'area' field links to a PermissionsV2 document by its 'area' field
  email: string;
  password: string;
  isSeller: boolean;
}
`,
    getPermissionsExample: `
// --- File: admin/adminServices/adminAuthServices.ts ---

export const getPermissions = async (
  decoded: string // This is the admin's ObjectId as a string
): Promise<PrixResponse> => {
  try {
    // 1. Find the admin user by their ID
    const admin = await adminServices.readAdminById(decoded);
    const validAdmin = admin.result as Admin;

    // 2. Get the 'area' from the admin document
    const adminArea = validAdmin.area;

    // 3. Find the single permissions document where the 'area' field matches
    const permissionsdb = permissionsCollection();
    const permissions = await permissionsdb.findOne({ area: adminArea });

    if (permissions) {
      return {
        success: true,
        result: permissions,
        message: "Permisos encontrados.",
      };
    } else {
      return {
        success: false,
        message: "No se encontraron permisos para el área: " + adminArea,
      };
    }
  } catch (error) {
    // ... error handling
  }
};
`,
    ensureAuthenticatedExample: `
// --- File: admin/adminControllers/adminAuthControllers.ts ---

export const ensureAuthenticated = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const adminToken = req.cookies.adminToken;
    if (!adminToken) {
      res.status(401).send({ message: "No has iniciado sesión." });
      return;
    }

    // 1. Verify the JWT token to get the admin's ID
    const decoded = jwt.verify(adminToken, process.env.ADMIN_JWT_SECRET!) as { id: string };

    // 2. Fetch the permissions document linked to the admin's 'area'
    const permissionsResponse = await adminAuthServices.getPermissions(decoded.id);
    if (!permissionsResponse.success) {
      res.status(403).send(permissionsResponse);
      return;
    }

    // 3. Attach the permissions object to the Express request object
    req.admin = decoded;
    req.permissions = permissionsResponse.result; // Now available in subsequent middleware/controllers
    
    next();
  } catch (err) {
    next(err);
  }
};
`,
    permissionCheckExample: `
// --- File: product/productControllers.ts ---

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Check for a specific permission before executing the logic
    if (!req.permissions?.products.createProduct) {
      res.status(403).send({
        success: false,
        message: "No tienes permiso para crear productos.",
      });
      return;
    }

    // ... logic to create the product
    
  } catch (e) {
    next(e);
  }
};
`
};