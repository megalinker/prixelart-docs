const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: User & Authentication",
        description: "This section covers all endpoints related to user management, including public registration/login, session handling, password recovery, and administrative actions.",

        publicAuthTitle: "Public Authentication & Password Management",
        publicAuthAlert: "These endpoints are public and do not require an existing session.",
        registerTitle: "Register User",
        registerDesc: "Creates a new user account. On success, it returns the new user object and sets a session cookie (`token`).",
        loginTitle: "Login User",
        loginDesc: "Authenticates a user with email and password. On success, returns the user object and sets the `token` session cookie.",
        forgotPasswordTitle: "Forgot Password",
        forgotPasswordDesc: "Initiates the password recovery process. Sends an email with a time-limited reset link to the user's email address.",
        resetPasswordTitle: "Reset Password",
        resetPasswordDesc: "Sets a new password for a user using a valid token from the forgot password email.",
        checkTokenTitle: "Check Password Reset Token",
        checkTokenDesc: "Verifies if a password reset token is still valid. Useful for front-end to check before displaying the password reset form.",

        userAuthTitle: "User Authenticated Endpoints",
        userAuthAlert: "These endpoints require a valid user session cookie (`token`).",
        getCurrentUserTitle: "Get Current User",
        getCurrentUserDesc: "Retrieves the profile of the currently authenticated user. Returns 401 Unauthorized if the session is not valid.",
        logoutTitle: "Logout User",
        logoutDesc: "Clears the user's `token` session cookie, effectively logging them out.",
        changePasswordTitle: "Change Password",
        changePasswordDesc: "Allows an authenticated user to change their own password by providing their current password.",

        prixerEndpointsTitle: "Prixer-Specific Endpoints",
        prixerEndpointsAlert: "Requires a valid user session for a user with a Prixer profile.",
        readPrixerStatsTitle: "Read Prixer Stats",
        readPrixerStatsDesc: "Retrieves dashboard statistics for the specified Prixer. The authenticated user must be the owner of the profile.",

        adminCrudTitle: "Administrative User Management",
        adminCrudAlert: "All endpoints in this section require a valid <strong>Admin</strong> session and specific permissions.",
        createUserTitle: "Create User",
        createUserDesc: "Allows an admin to create a new user account.",
        readAllUsersTitle: "Read All Users",
        readAllUsersDesc: "Retrieves a list of all user accounts.",
        readUserByIdTitle: "Read User by ID",
        readUserByIdDesc: "Retrieves a single user's details by their MongoDB ObjectId.",
        readUsersByIdsTitle: "Read Users by a List of IDs",
        readUsersByIdsDesc: "Retrieves a list of users corresponding to the provided array of MongoDB ObjectIds.",
        readUserByAccountTitle: "Read User by Account ID",
        readUserByAccountDesc: "Finds a user based on their associated wallet/account ID.",
        updateUserTitle: "Update User",
        updateUserDesc: "Updates a user's profile information.",
        changePrixerPasswordTitle: "Change Prixer Password",
        changePrixerPasswordDesc: "Allows a highly privileged admin to change a Prixer's password directly without knowing the old one. This is a sensitive operation.",
        deleteUserTitle: "Delete User",
        deleteUserDesc: "Permanently deletes a user account by their username.",

        labels: {
            reqBody: "Request Body:",
            reqBodyPartial: "Request Body (Partial User object):",
            successResponse: "Success Response (200):",
            failureResponse: "Failure Response (200):",
            permissionRequired: "Permission Required:",
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Customer Account Management",
        description: "This module is the central system for managing all user accounts on the platform, including both regular customers and artists (Prixers). It provides all the necessary tools for user registration, login, and administrative oversight.",

        keyFeaturesTitle: "Key Features & Processes",
        feature1Title: "Customer Registration",
        feature1Desc: "New users can create an account on the website using their name, email, and a password. This allows them to track orders, save information, and engage with the platform.",
        feature2Title: "Secure Login",
        feature2Desc: "Registered users can securely log in to their accounts. The system maintains their session, allowing for a seamless experience across the site.",
        feature3Title: "Password Recovery",
        feature3Desc: "A standard 'Forgot Password' feature is available. Users can request a password reset link to be sent to their registered email address, enabling them to regain access to their account securely.",
        feature4Title: "Profile Management",
        feature4Desc: "Users can manage their personal information, such as their name, phone number, and shipping addresses, through their account dashboard.",

        relationshipTitle: "The User-Prixer Relationship",
        relationshipDesc: "It's important to understand that a 'Prixer' (an artist) is not a separate type of account. Instead, a Prixer is a standard **User** who has been given special status and has an additional 'Prixer Profile' associated with their account.",
        relationship1Title: "Unified Account",
        relationship1Desc: "Every Prixer starts as a regular User. They log in through the same system and have all the standard user functionalities.",
        relationship2Title: "Promotion to Prixer",
        relationship2Desc: "An administrator can 'promote' a regular user to a Prixer. This action adds a special `prixer` section to their user data, unlocking artist-specific features like art uploads and a public profile.",

        adminCapsTitle: "Administrative Capabilities",
        adminCapsDesc: "Administrators with the appropriate permissions have a comprehensive set of tools to manage the user base from the admin panel.",
        adminCap1Title: "View All Users",
        adminCap1Desc: "Admins can view a complete list of all registered users, making it easy to search for and find specific customer or artist accounts.",
        adminCap2Title: "Create Accounts Manually",
        adminCap2Desc: "Admins can create new user accounts on behalf of customers, which is useful for phone orders or special cases.",
        adminCap3Title: "Edit User Information",
        adminCap3Desc: "For customer support purposes, admins can help users update their profile information.",
        adminCap4Title: "Disable or Delete Accounts",
        adminCap4Desc: "Admins have the ability to deactivate or permanently delete user accounts if necessary.",
        adminCap5Title: "Assist with Password Changes",
        adminCap5Desc: "In special cases, high-level admins can directly assist an artist (Prixer) with changing their password.",
        securityAlert: "<strong>Data Security:</strong> All sensitive information, especially user passwords, is securely encrypted in the database. Administrators can never view a user's actual password."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Usuario y Autenticación",
        description: "Esta sección cubre todos los endpoints relacionados con la gestión de usuarios, incluyendo el registro/inicio de sesión público, manejo de sesiones, recuperación de contraseña y acciones administrativas.",

        publicAuthTitle: "Autenticación Pública y Gestión de Contraseñas",
        publicAuthAlert: "Estos endpoints son públicos y no requieren una sesión existente.",
        registerTitle: "Registrar Usuario",
        registerDesc: "Crea una nueva cuenta de usuario. En caso de éxito, devuelve el nuevo objeto de usuario y establece una cookie de sesión (`token`).",
        loginTitle: "Iniciar Sesión de Usuario",
        loginDesc: "Autentica a un usuario con correo y contraseña. En caso de éxito, devuelve el objeto de usuario y establece la cookie de sesión `token`.",
        forgotPasswordTitle: "Olvidé Contraseña",
        forgotPasswordDesc: "Inicia el proceso de recuperación de contraseña. Envía un correo electrónico con un enlace de restablecimiento de tiempo limitado a la dirección de correo del usuario.",
        resetPasswordTitle: "Restablecer Contraseña",
        resetPasswordDesc: "Establece una nueva contraseña para un usuario utilizando un token válido del correo de 'olvidé contraseña'.",
        checkTokenTitle: "Verificar Token de Restablecimiento de Contraseña",
        checkTokenDesc: "Verifica si un token de restablecimiento de contraseña sigue siendo válido. Útil para que el front-end verifique antes de mostrar el formulario de restablecimiento.",

        userAuthTitle: "Endpoints para Usuarios Autenticados",
        userAuthAlert: "Estos endpoints requieren una cookie de sesión de usuario válida (`token`).",
        getCurrentUserTitle: "Obtener Usuario Actual",
        getCurrentUserDesc: "Recupera el perfil del usuario actualmente autenticado. Devuelve 401 Unauthorized si la sesión no es válida.",
        logoutTitle: "Cerrar Sesión de Usuario",
        logoutDesc: "Limpia la cookie de sesión `token` del usuario, cerrando su sesión de manera efectiva.",
        changePasswordTitle: "Cambiar Contraseña",
        changePasswordDesc: "Permite a un usuario autenticado cambiar su propia contraseña proporcionando su contraseña actual.",

        prixerEndpointsTitle: "Endpoints Específicos para Prixers",
        prixerEndpointsAlert: "Requiere una sesión de usuario válida para un usuario con un perfil de Prixer.",
        readPrixerStatsTitle: "Leer Estadísticas de Prixer",
        readPrixerStatsDesc: "Recupera estadísticas del panel para el Prixer especificado. El usuario autenticado debe ser el propietario del perfil.",

        adminCrudTitle: "Gestión Administrativa de Usuarios",
        adminCrudAlert: "Todos los endpoints de esta sección requieren una sesión de <strong>Administrador</strong> válida y permisos específicos.",
        createUserTitle: "Crear Usuario",
        createUserDesc: "Permite a un administrador crear una nueva cuenta de usuario.",
        readAllUsersTitle: "Leer Todos los Usuarios",
        readAllUsersDesc: "Recupera una lista de todas las cuentas de usuario.",
        readUserByIdTitle: "Leer Usuario por ID",
        readUserByIdDesc: "Recupera los detalles de un solo usuario por su ObjectId de MongoDB.",
        readUsersByIdsTitle: "Leer Usuarios por una Lista de IDs",
        readUsersByIdsDesc: "Recupera una lista de usuarios correspondiente al array de ObjectIds de MongoDB proporcionado.",
        readUserByAccountTitle: "Leer Usuario por ID de Cuenta",
        readUserByAccountDesc: "Encuentra un usuario basado en su ID de billetera/cuenta asociada.",
        updateUserTitle: "Actualizar Usuario",
        updateUserDesc: "Actualiza la información del perfil de un usuario.",
        changePrixerPasswordTitle: "Cambiar Contraseña de Prixer",
        changePrixerPasswordDesc: "Permite a un administrador con privilegios elevados cambiar la contraseña de un Prixer directamente sin saber la anterior. Es una operación sensible.",
        deleteUserTitle: "Eliminar Usuario",
        deleteUserDesc: "Elimina permanentemente una cuenta de usuario por su nombre de usuario.",

        labels: {
            reqBody: "Cuerpo de la Solicitud:",
            reqBodyPartial: "Cuerpo de la Solicitud (Objeto User parcial):",
            successResponse: "Respuesta Exitosa (200):",
            failureResponse: "Respuesta Fallida (200):",
            permissionRequired: "Permiso Requerido:",
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Gestión de Cuentas de Cliente",
        description: "Este módulo es el sistema central para gestionar todas las cuentas de usuario en la plataforma, incluyendo tanto a clientes regulares como a artistas (Prixers). Proporciona todas las herramientas necesarias para el registro de usuarios, inicio de sesión y supervisión administrativa.",

        keyFeaturesTitle: "Características y Procesos Clave",
        feature1Title: "Registro de Clientes",
        feature1Desc: "Los nuevos usuarios pueden crear una cuenta en el sitio web usando su nombre, correo y una contraseña. Esto les permite rastrear pedidos, guardar información e interactuar con la plataforma.",
        feature2Title: "Inicio de Sesión Seguro",
        feature2Desc: "Los usuarios registrados pueden iniciar sesión de forma segura en sus cuentas. El sistema mantiene su sesión, permitiendo una experiencia fluida en todo el sitio.",
        feature3Title: "Recuperación de Contraseña",
        feature3Desc: "Está disponible una función estándar de 'Olvidé Contraseña'. Los usuarios pueden solicitar que se envíe un enlace de restablecimiento a su correo registrado, permitiéndoles recuperar el acceso a su cuenta de forma segura.",
        feature4Title: "Gestión de Perfil",
        feature4Desc: "Los usuarios pueden gestionar su información personal, como su nombre, número de teléfono y direcciones de envío, a través de su panel de cuenta.",

        relationshipTitle: "La Relación Usuario-Prixer",
        relationshipDesc: "Es importante entender que un 'Prixer' (un artista) no es un tipo de cuenta separado. En cambio, un Prixer es un **Usuario** estándar al que se le ha dado un estatus especial y tiene un 'Perfil de Prixer' adicional asociado a su cuenta.",
        relationship1Title: "Cuenta Unificada",
        relationship1Desc: "Todo Prixer comienza como un Usuario regular. Inician sesión a través del mismo sistema y tienen todas las funcionalidades estándar de un usuario.",
        relationship2Title: "Promoción a Prixer",
        relationship2Desc: "Un administrador puede 'promover' a un usuario regular a Prixer. Esta acción añade una sección especial `prixer` a sus datos de usuario, desbloqueando características específicas de artista como la subida de arte y un perfil público.",

        adminCapsTitle: "Capacidades Administrativas",
        adminCapsDesc: "Los administradores con los permisos apropiados tienen un conjunto completo de herramientas para gestionar la base de usuarios desde el panel de administración.",
        adminCap1Title: "Ver Todos los Usuarios",
        adminCap1Desc: "Los administradores pueden ver una lista completa de todos los usuarios registrados, facilitando la búsqueda de cuentas específicas de clientes o artistas.",
        adminCap2Title: "Crear Cuentas Manualmente",
        adminCap2Desc: "Los administradores pueden crear nuevas cuentas de usuario en nombre de los clientes, lo cual es útil para pedidos telefónicos o casos especiales.",
        adminCap3Title: "Editar Información de Usuario",
        adminCap3Desc: "Para fines de soporte al cliente, los administradores pueden ayudar a los usuarios a actualizar la información de su perfil.",
        adminCap4Title: "Desactivar o Eliminar Cuentas",
        adminCap4Desc: "Los administradores tienen la capacidad de desactivar o eliminar permanentemente cuentas de usuario si es necesario.",
        adminCap5Title: "Asistir con Cambios de Contraseña",
        adminCap5Desc: "En casos especiales, los administradores de alto nivel pueden ayudar directamente a un artista (Prixer) a cambiar su contraseña.",
        securityAlert: "<strong>Seguridad de Datos:</strong> Toda la información sensible, especialmente las contraseñas de los usuarios, está encriptada de forma segura en la base de datos. Los administradores nunca pueden ver la contraseña real de un usuario."
    }
};

export const content = { en, es };

export const codeBlocks = {
    registerBody: `
{
  "firstName": "John",
  "lastName": "Doe",
  "username": "johndoe",
  "email": "john.doe@example.com",
  "password": "strongpassword123",
  "role": ["Consumer"]
}
`,
    registerSuccess: `
{
  "success": true,
  "message": "Éxito",
  "result": {
    "firstName": "John",
    "lastName": "Doe",
    "username": "johndoe",
    "email": "john.doe@example.com",
    "role": ["Consumer"],
    "active": true,
    "_id": "60d0fe4f5311236168a109de"
  }
}
`,
    registerFailure: `
{
  "success": false,
  "message": "Disculpa, el correo del usuario ya está registrado."
}
`,
    loginBody: `
{
  "email": "john.doe@example.com",
  "password": "strongpassword123"
}
`,
    loginSuccess: `
{
  "success": true,
  "message": "Login exitoso.",
  "result": {
    // Full user object, excluding password
    "_id": "60d0fe4f5311236168a109de",
    "firstName": "John",
    "username": "johndoe",
    "email": "john.doe@example.com",
    "role": ["Consumer"],
    "active": true
  }
}
`,
    loginFailure: `
{
  "success": false,
  "message": "Inténtalo de nuevo, contraseña incorrecta."
}
`,
    forgotPasswordBody: `
{
  "email": "john.doe@example.com"
}
`,
    resetPasswordBody: `
{
  "token": "a_valid_jwt_reset_token",
  "newPassword": "MyNewSecurePassword!"
}
`,
    changePasswordBody: `
{
  "user": {
    "username": "johndoe",
    "password": "strongpassword123"
  },
  "newPassword": "MyNewSecurePassword!"
}
`,
    checkTokenBody: `
{
  "token": "a_jwt_reset_token_from_email"
}
`,
    updateUserBody: `
{
  "firstName": "Jonathan",
  "phone": "555-123-4567",
  "city": "New York"
}
`,
    usersByIdsBody: `
{
  "ids": ["60d0fe4f5311236168a109de", "60d0ff4f5311236168a109df"]
}
`,
    userByAccountBody: `
{
  "account": "nanoid_account_id_string"
}
`,
};