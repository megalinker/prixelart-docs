//--- File: src/pages/Introduction/Authentication.content.ts ---

// This file holds all the translatable content for the Authentication page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Authentication",
        description: "The Prixelart API uses a JSON Web Token (JWT) based authentication system, managed via secure, HTTP-only cookies. There are two distinct authentication flows: one for standard Users (Consumers, Prixers) and another for Admins. Tokens have a default lifetime of 4 hours.",
        
        userAuthSectionTitle: "User Authentication",
        userAuthDesc: "Standard users authenticate against the `/login` endpoint. Upon successful validation of credentials, the server sets a secure, HTTP-only cookie named `token` in the user's browser. This cookie is automatically sent with all subsequent requests to the API, allowing the server to identify the user.",
        userLoginReqTitle: "Login Request",
        userLoginSuccessTitle: "Successful Login Response",
        userLoginSuccessDesc: "The server responds with the user's profile information. More importantly, it includes a `Set-Cookie` header in the HTTP response to create the `token` cookie. Note the nested `result` object, which is a product of how the controller wraps the service layer response.",

        adminAuthSectionTitle: "Admin Authentication",
        adminAuthDesc: "Admin authentication is a separate process that uses the `/admin/login` endpoint. It functions similarly to user authentication but uses a different cookie named `adminToken`. This separation ensures that admin sessions are managed independently from user sessions.",
        adminLoginReqTitle: "Admin Login Request",
        adminLoginSuccessTitle: "Successful Admin Login Response",
        adminLoginSuccessDesc: "Upon success, the server sets the `adminToken` cookie and returns the admin's complete, granular permissions object based on their assigned \"Area\". The frontend uses this object to conditionally render UI elements.",
        
        logoutSectionTitle: "Session Termination (Logout)",
        logoutDesc: "To log out, the client should send a POST request to the corresponding logout endpoint. The server will respond by clearing the authentication cookie from the browser, effectively ending the session.",

        middlewareSectionTitle: "Middleware & Protected Routes",
        middlewareDesc: "On protected routes, `ensureAuthenticated` middleware functions are used to verify the JWT token. If the token is valid, the middleware decodes it, fetches the corresponding user/admin from the database, and attaches relevant information (like `userId` or `permissions`) to the Express `request` object.",
        unauthAccessTitle: "Unauthenticated Access",
        unauthAccessDesc: "If a request is made to a protected admin route without a valid `adminToken`, the API will respond with a `401 Unauthorized` status and an error message. The frontend should handle this by redirecting the user to the login page.",
        middlewareExampleTitle: "Middleware Example (Admin)",
        
        passwordRecoverySectionTitle: "Password Recovery",
        passwordRecoveryDesc: "The API provides a two-step flow for users who have forgotten their password.",
        passwordRecoveryStep1: "Step 1: Request a Reset Link",
        passwordRecoveryStep1Desc: "The user provides their email. The server generates a short-lived, single-use JWT and sends it to the user's email in a recovery link.",
        passwordRecoveryStep2: "Step 2: Reset the Password",
        passwordRecoveryStep2Desc: "The user clicks the link, which directs them to a frontend page. That page then submits the token along with the new password to the API.",
        forgotPasswordReqTitle: "Forgot Password Request",
        resetPasswordReqTitle: "Reset Password Request",
        
        cookieSecurityAlertTitle: "Cookie Security",
        cookieSecurityAlertDesc: "All authentication cookies (`token` and `adminToken`) are configured as `HttpOnly`, `Secure`, and `SameSite=None`. This is a critical security measure that prevents client-side JavaScript from accessing the cookie (mitigating XSS attacks) and ensures it is only sent over encrypted HTTPS connections."
    },
    // --- Business Content ---
    business: {
        title: "User & Admin Access",
        description: "The Prixelart platform provides two distinct and secure access points: one for general users (including artists and customers) and a separate, more privileged one for company administrators. This separation ensures the security and integrity of the platform's data and operations.",
        
        userAccessSectionTitle: "User Access (Customers & Artists)",
        userAccessDesc: "All public-facing interactions are handled through the user access system.",
        feature1Title: "Registration & Login",
        feature1Desc: "Users can create an account or log in using their email and password. This gives them a persistent session to manage their profile, view order history, or upload art.",
        feature2Title: "User Roles",
        feature2Desc: "A user can be a 'Consumer', an 'Artist' (Prixer), or both. Their role determines what features they can access on the platform, such as an artist's ability to upload new artwork.",
        feature3Title: "Session Management",
        feature3Desc: "Once logged in, the system securely remembers the user for a set period (4 hours), providing a seamless browsing experience without requiring them to log in on every visit.",
        feature4Title: "Self-Service Password Recovery",
        feature4Desc: "Users who forget their password can use a secure, email-based process to reset it without needing to contact support.",

        adminAccessSectionTitle: "Administrator Access",
        adminAccessDesc: "Administrators have a separate, dedicated login portal. This system is designed for internal staff to manage the platform's operations.",
        feature5Title: "Separate Login",
        feature5Desc: "Admins use a different login page and credentials from standard users. This creates a clear security boundary.",
        feature6Title: "Role-Based Permissions",
        feature6Desc: "Not all admins are equal. The system uses a powerful role-based system where an admin's 'Area' (e.g., Sales, Production, Master) dictates exactly what they can see and do. This prevents unauthorized actions and ensures staff can only access tools relevant to their job.",
        
        securityAlert: "Security First: The dual-login system is a critical security feature. It prevents the escalation of privileges and ensures that administrative functions are completely isolated from the public-facing website."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Autenticación",
        description: "La API de Prixelart utiliza un sistema de autenticación basado en JSON Web Tokens (JWT), gestionado a través de cookies seguras y de tipo HTTP-only. Existen dos flujos de autenticación distintos: uno para Usuarios estándar (Consumidores, Prixers) y otro para Administradores. Los tokens tienen una vida útil predeterminada de 4 horas.",
        
        userAuthSectionTitle: "Autenticación de Usuario",
        userAuthDesc: "Los usuarios estándar se autentican contra el endpoint `/login`. Tras una validación exitosa de las credenciales, el servidor establece una cookie segura y HTTP-only llamada `token` en el navegador del usuario. Esta cookie se envía automáticamente con todas las solicitudes posteriores a la API, permitiendo al servidor identificar al usuario.",
        userLoginReqTitle: "Solicitud de Inicio de Sesión",
        userLoginSuccessTitle: "Respuesta Exitosa de Inicio de Sesión",
        userLoginSuccessDesc: "El servidor responde con la información del perfil del usuario. Más importante aún, incluye una cabecera `Set-Cookie` en la respuesta HTTP para crear la cookie `token`. Nótese el objeto `result` anidado, que es producto de cómo el controlador envuelve la respuesta de la capa de servicio.",

        adminAuthSectionTitle: "Autenticación de Administrador",
        adminAuthDesc: "La autenticación de administradores es un proceso separado que utiliza el endpoint `/admin/login`. Funciona de manera similar a la autenticación de usuarios, pero utiliza una cookie diferente llamada `adminToken`. Esta separación asegura que las sesiones de administrador se gestionen de forma independiente a las de los usuarios.",
        adminLoginReqTitle: "Solicitud de Inicio de Sesión de Admin",
        adminLoginSuccessTitle: "Respuesta Exitosa de Inicio de Sesión de Admin",
        adminLoginSuccessDesc: "Tras el éxito, el servidor establece la cookie `adminToken` y devuelve el objeto completo y granular de permisos del administrador, basado en su \"Área\" asignada. El frontend utiliza este objeto para renderizar condicionalmente los elementos de la interfaz de usuario.",
        
        logoutSectionTitle: "Terminación de Sesión (Cerrar Sesión)",
        logoutDesc: "Para cerrar sesión, el cliente debe enviar una solicitud POST al endpoint de logout correspondiente. El servidor responderá limpiando la cookie de autenticación del navegador, finalizando efectivamente la sesión.",

        middlewareSectionTitle: "Middleware y Rutas Protegidas",
        middlewareDesc: "En las rutas protegidas, se utilizan funciones de middleware `ensureAuthenticated` para verificar el token JWT. Si el token es válido, el middleware lo decodifica, obtiene el usuario/administrador correspondiente de la base de datos y adjunta información relevante (como `userId` o `permissions`) al objeto `request` de Express.",
        unauthAccessTitle: "Acceso no Autenticado",
        unauthAccessDesc: "Si se realiza una solicitud a una ruta de administrador protegida sin una `adminToken` válida, la API responderá con un estado `401 Unauthorized` y un mensaje de error. El frontend debería manejar esto redirigiendo al usuario a la página de inicio de sesión.",
        middlewareExampleTitle: "Ejemplo de Middleware (Admin)",
        
        passwordRecoverySectionTitle: "Recuperación de Contraseña",
        passwordRecoveryDesc: "La API proporciona un flujo de dos pasos para los usuarios que han olvidado su contraseña.",
        passwordRecoveryStep1: "Paso 1: Solicitar un Enlace de Restablecimiento",
        passwordRecoveryStep1Desc: "El usuario proporciona su correo electrónico. El servidor genera un JWT de corta duración y de un solo uso y lo envía al correo electrónico del usuario en un enlace de recuperación.",
        passwordRecoveryStep2: "Paso 2: Restablecer la Contraseña",
        passwordRecoveryStep2Desc: "El usuario hace clic en el enlace, que lo dirige a una página del frontend. Esa página luego envía el token junto con la nueva contraseña a la API.",
        forgotPasswordReqTitle: "Solicitud de Olvido de Contraseña",
        resetPasswordReqTitle: "Solicitud de Restablecimiento de Contraseña",
        
        cookieSecurityAlertTitle: "Seguridad de las Cookies",
        cookieSecurityAlertDesc: "Todas las cookies de autenticación (`token` y `adminToken`) están configuradas como `HttpOnly`, `Secure` y `SameSite=None`. Esta es una medida de seguridad crítica que evita que el JavaScript del lado del cliente acceda a la cookie (mitigando ataques XSS) y asegura que solo se envíe a través de conexiones HTTPS encriptadas."
    },
    // --- Business Content ---
    business: {
        title: "Acceso de Usuarios y Administradores",
        description: "La plataforma Prixelart proporciona dos puntos de acceso distintos y seguros: uno para usuarios generales (incluyendo artistas y clientes) y otro separado y más privilegiado para los administradores de la empresa. Esta separación garantiza la seguridad e integridad de los datos y operaciones de la plataforma.",
        
        userAccessSectionTitle: "Acceso de Usuario (Clientes y Artistas)",
        userAccessDesc: "Todas las interacciones de cara al público se manejan a través del sistema de acceso de usuario.",
        feature1Title: "Registro e Inicio de Sesión",
        feature1Desc: "Los usuarios pueden crear una cuenta o iniciar sesión usando su correo electrónico y contraseña. Esto les da una sesión persistente para gestionar su perfil, ver el historial de pedidos o subir arte.",
        feature2Title: "Roles de Usuario",
        feature2Desc: "Un usuario puede ser un 'Consumidor', un 'Artista' (Prixer), o ambos. Su rol determina a qué funcionalidades pueden acceder en la plataforma, como la capacidad de un artista para subir nuevas obras de arte.",
        feature3Title: "Gestión de Sesión",
        feature3Desc: "Una vez iniciada la sesión, el sistema recuerda de forma segura al usuario durante un período determinado (4 horas), proporcionando una experiencia de navegación fluida sin necesidad de iniciar sesión en cada visita.",
        feature4Title: "Recuperación de Contraseña de Autoservicio",
        feature4Desc: "Los usuarios que olviden su contraseña pueden usar un proceso seguro basado en correo electrónico para restablecerla sin necesidad de contactar a soporte.",

        adminAccessSectionTitle: "Acceso de Administrador",
        adminAccessDesc: "Los administradores tienen un portal de inicio de sesión separado y dedicado. Este sistema está diseñado para que el personal interno gestione las operaciones de la plataforma.",
        feature5Title: "Inicio de Sesión Separado",
        feature5Desc: "Los administradores utilizan una página de inicio de sesión y credenciales diferentes a las de los usuarios estándar. Esto crea una clara barrera de seguridad.",
        feature6Title: "Permisos Basados en Roles",
        feature6Desc: "No todos los administradores son iguales. El sistema utiliza un potente sistema basado en roles donde el 'Área' de un administrador (p. ej., Ventas, Producción, Master) dicta exactamente lo que pueden ver y hacer. Esto previene acciones no autorizadas y asegura que el personal solo acceda a las herramientas relevantes para su trabajo.",
        
        securityAlert: "La Seguridad es lo Primero: El sistema de doble inicio de sesión es una característica de seguridad crítica. Previene la escalada de privilegios y asegura que las funciones administrativas estén completamente aisladas del sitio web público."
    }
};

export const content = { en, es };

export const codeBlocks = {
    userLoginRequest: `
POST /login
Content-Type: application/json

{
  "email": "consumer@example.com",
  "password": "yourpassword123"
}
`,
    userLoginResponse: `
// The outer 'result' comes from the auth service, 
// the inner 'result' comes from the user service.
{
  "success": true,
  "message": "Login exitoso.",
  "result": {
    "success": true,
    "message": "User found successfully.",
    "result": {
      "_id": "60c7c8d7b8f9e2a1b0e3d4f5",
      "firstName": "John",
      "lastName": "Doe",
      "email": "consumer@example.com",
      "username": "johndoe",
      "prixer": null
      // ...other user fields without password
    }
  }
}
`,
    adminLoginRequest: `
POST /admin/login
Content-Type: application/json

{
  "email": "admin@prixelart.com",
  "password": "adminpassword456"
}
`,
    adminLoginResponse: `
{
  "success": true,
  "message": "Login exitoso.",
  "result": {
    "_id": "60f0b4d3a1b2c3d4e5f6a7b8",
    "area": "Master",
    "admins": {
      "createAdmin": true,
      "readAdmins": true,
      // ...all other granular permissions
    },
    "art": {
      "artBan": true,
      // ...
    }
  }
}
`,
    logoutRequest: `
POST /logout
POST /admin/logout
`,
    unauthenticatedResponse: `
// For Admin routes
{
  "success": false,
  "message": "No has iniciado sesión. Por favor inicia sesión para continuar."
}

// For User routes, the middleware currently allows the request to proceed
// but req.userId will be undefined. The controller logic must handle this.
`,
    forgotPasswordRequest: `
POST /forgot-password
Content-Type: application/json

{
  "email": "user.to.recover@example.com"
}
`,
    resetPasswordRequest: `
POST /reset-password
Content-Type: application/json

{
  "token": "a_valid_jwt_token_from_email_link",
  "newPassword": "a_strong_new_password"
}
`,
    ensureAuthMiddleware: `
// --- File: admin/adminControllers/adminAuthControllers.ts ---

export const ensureAuthenticated = async (req, res, next) => {
  try {
    const adminToken = req.cookies.adminToken;
    if (!adminToken) {
      // 1. If no token, reject the request
      res.status(401).send({
        success: false,
        message: "No has iniciado sesión...",
      });
      return;
    }

    // 2. Verify the JWT token
    const decoded = jwt.verify(adminToken, process.env.ADMIN_JWT_SECRET);

    // 3. Fetch permissions and admin details
    const permissionsResponse = await adminAuthServices.getPermissions(decoded.id);
    // ... error handling for permissions ...
    const adminUser = await adminServices.readAdminById(decoded.id);

    // 4. Attach details to the request object
    req.admin = decoded;
    req.permissions = permissionsResponse.result;
    // ...
    next();
  } catch (err) {
    // 5. Handle token verification errors (e.g., expired, invalid)
    next(err);
  }
};
`
};