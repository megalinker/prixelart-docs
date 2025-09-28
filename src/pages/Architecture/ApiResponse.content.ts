const en = {
    // --- Dev Content ---
    dev: {
        title: "Standard API Response (`PrixResponse`)",
        description: "To ensure consistency and predictability across the entire API, all service functions and controllers return a standardized JSON object. This robust pattern simplifies error handling and makes client-side development significantly easier.",

        interfaceTitle: "The `PrixResponse` Interface",
        interfaceDesc: "The standard response object is defined by the `PrixResponse` interface. It is strongly typed to provide excellent developer experience and type safety.",
        fieldSuccess: "<strong>`success` (boolean):</strong> The most important field. `true` indicates the requested operation succeeded. `false` indicates it failed for any reason.",
        fieldMessage: "<strong>`message` (string):</strong> A clear, human-readable message describing the outcome. This can be directly shown to the end-user in toasts, alerts, or forms.",
        fieldResult: "<strong>`result` (PrixResult, optional):</strong> If the operation returns data (e.g., a fetched document, a list of items), that data will be in this key. The `PrixResult` type is a union of all possible data structures that can be returned by the API, providing strong type-safety.",

        benefitsTitle: "Why Use This Pattern? (Key Benefits)",
        benefitConsistency: "<strong>Consistency:</strong> Every API endpoint behaves the same way. Frontend developers always know what to expect.",
        benefitErrorHandling: "<strong>Predictable Error Handling:</strong> No more guessing how to catch errors. The logic is always `if (data.success) { ... } else { ... }`.",
        benefitCommunication: "<strong>Clear Communication:</strong> The `message` field provides a direct channel to communicate with the user, reducing the need for hardcoded error strings on the frontend.",
        benefitDecoupling: "<strong>Decoupling:</strong> Service layers don't need to know about HTTP. They focus purely on business logic and return a simple success/failure object. The controller handles the HTTP translation.",

        servicesTitle: "Implementation in Services",
        servicesDesc: "Service functions are responsible for all business logic and for constructing the final `PrixResponse` object. A single service function should handle all possible outcomes—success, expected failures (like \"not found\"), and unexpected exceptions—and wrap the result in the standard format.",
        servicesAlertTitle: "Key Principle",
        servicesAlertDesc: "By handling all foreseeable outcomes within the service and returning `success: false`, we prevent application crashes and provide the controller with a clean, predictable object to work with, every single time.",

        controllersTitle: "Usage in Controllers",
        controllersDesc: "Controllers become lean \"translators\" between HTTP and the service layer. Their primary job is to parse the request, call the appropriate service function, and then map the resulting `PrixResponse` to a suitable HTTP response.",

        statusCodesTitle: "Choosing the Right HTTP Status Code",
        statusCodesDesc: "The `success` flag is a reliable indicator for setting the status code. Here are some common conventions used in this project:",
        tableScenario: "Scenario",
        tableStatus: "HTTP Status",
        tableDesc: "Description",
        scenarioGet: "Successful GET, PUT, DELETE",
        statusGet: "200 OK",
        descGet: "The request was successful.",
        scenarioPost: "Successful POST (Creation)",
        statusPost: "201 Created",
        descPost: "A new resource was successfully created.",
        scenarioValidation: "Validation Failure",
        statusValidation: "400 Bad Request",
        descValidation: "Missing or invalid data in the request body.",
        scenarioAuth: "Authentication Failure",
        statusAuth: "401 Unauthorized",
        descAuth: "User is not logged in.",
        scenarioPermission: "Permission Denied",
        statusPermission: "403 Forbidden",
        descPermission: "User is logged in but lacks specific permissions.",
        scenarioNotFound: "Resource Not Found",
        statusNotFound: "404 Not Found",
        descNotFound: "The requested item (e.g., by ID) does not exist.",
        controllerExampleDesc: "Here is a more realistic controller example:",

        frontendTitle: "Frontend Consumption",
        frontendDesc: "This pattern makes handling API calls on the client-side incredibly straightforward and robust."
    },
    // --- Business Content ---
    // This is a highly technical page, so it doesn't have a business view.
    // We can provide a placeholder or simply not render it in business mode.
    // For this case, we'll assume it's dev-only.
    business: {}
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Respuesta de API Estándar (`PrixResponse`)",
        description: "Para garantizar la consistencia y previsibilidad en toda la API, todas las funciones de servicio y controladores devuelven un objeto JSON estandarizado. Este patrón robusto simplifica el manejo de errores y facilita significativamente el desarrollo del lado del cliente.",

        interfaceTitle: "La Interfaz `PrixResponse`",
        interfaceDesc: "El objeto de respuesta estándar se define por la interfaz `PrixResponse`. Está fuertemente tipado para proporcionar una excelente experiencia de desarrollador y seguridad de tipos.",
        fieldSuccess: "<strong>`success` (booleano):</strong> El campo más importante. `true` indica que la operación solicitada tuvo éxito. `false` indica que falló por cualquier motivo.",
        fieldMessage: "<strong>`message` (string):</strong> Un mensaje claro y legible para humanos que describe el resultado. Puede mostrarse directamente al usuario final en notificaciones, alertas o formularios.",
        fieldResult: "<strong>`result` (PrixResult, opcional):</strong> Si la operación devuelve datos (p. ej., un documento obtenido, una lista de elementos), esos datos estarán en esta clave. El tipo `PrixResult` es una unión de todas las posibles estructuras de datos que puede devolver la API, proporcionando una fuerte seguridad de tipos.",

        benefitsTitle: "¿Por Qué Usar Este Patrón? (Beneficios Clave)",
        benefitConsistency: "<strong>Consistencia:</strong> Cada endpoint de la API se comporta de la misma manera. Los desarrolladores de frontend siempre saben qué esperar.",
        benefitErrorHandling: "<strong>Manejo de Errores Predecible:</strong> No más adivinanzas sobre cómo capturar errores. La lógica es siempre `if (data.success) { ... } else { ... }`.",
        benefitCommunication: "<strong>Comunicación Clara:</strong> El campo `message` proporciona un canal directo para comunicarse con el usuario, reduciendo la necesidad de cadenas de texto de error codificadas en el frontend.",
        benefitDecoupling: "<strong>Desacoplamiento:</strong> Las capas de servicio no necesitan saber sobre HTTP. Se centran puramente en la lógica de negocio y devuelven un objeto simple de éxito/fracaso. El controlador se encarga de la traducción a HTTP.",

        servicesTitle: "Implementación en Servicios",
        servicesDesc: "Las funciones de servicio son responsables de toda la lógica de negocio y de construir el objeto `PrixResponse` final. Una única función de servicio debe manejar todos los resultados posibles —éxito, fallos esperados (como \"no encontrado\") y excepciones inesperadas— y envolver el resultado en el formato estándar.",
        servicesAlertTitle: "Principio Clave",
        servicesAlertDesc: "Al manejar todos los resultados previsibles dentro del servicio y devolver `success: false`, evitamos que la aplicación se bloquee y proporcionamos al controlador un objeto limpio y predecible con el que trabajar, en todo momento.",

        controllersTitle: "Uso en Controladores",
        controllersDesc: "Los controladores se convierten en \"traductores\" delgados entre HTTP y la capa de servicio. Su trabajo principal es analizar la solicitud, llamar a la función de servicio apropiada y luego mapear el `PrixResponse` resultante a una respuesta HTTP adecuada.",

        statusCodesTitle: "Eligiendo el Código de Estado HTTP Correcto",
        statusCodesDesc: "La bandera `success` es un indicador confiable para establecer el código de estado. Aquí hay algunas convenciones comunes utilizadas en este proyecto:",
        tableScenario: "Escenario",
        tableStatus: "Estado HTTP",
        tableDesc: "Descripción",
        scenarioGet: "GET, PUT, DELETE exitoso",
        statusGet: "200 OK",
        descGet: "La solicitud fue exitosa.",
        scenarioPost: "POST exitoso (Creación)",
        statusPost: "201 Creado",
        descPost: "Un nuevo recurso fue creado exitosamente.",
        scenarioValidation: "Fallo de Validación",
        statusValidation: "400 Solicitud Incorrecta",
        descValidation: "Datos faltantes o inválidos en el cuerpo de la solicitud.",
        scenarioAuth: "Fallo de Autenticación",
        statusAuth: "401 No Autorizado",
        descAuth: "El usuario no ha iniciado sesión.",
        scenarioPermission: "Permiso Denegado",
        statusPermission: "403 Prohibido",
        descPermission: "El usuario ha iniciado sesión pero carece de permisos específicos.",
        scenarioNotFound: "Recurso No Encontrado",
        statusNotFound: "404 No Encontrado",
        descNotFound: "El elemento solicitado (p. ej., por ID) no existe.",
        controllerExampleDesc: "Aquí hay un ejemplo de controlador más realista:",

        frontendTitle: "Consumo en el Frontend",
        frontendDesc: "Este patrón hace que el manejo de llamadas a la API en el lado del cliente sea increíblemente sencillo y robusto."
    },
    business: {}
};

export const content = { en, es };

export const codeBlocks = {
    prixResponseType: `
// --- File: src/types/responseModel.ts ---

// A union type of all possible data payloads
type PrixResult =
  | User
  | User[]
  | Product
  | Product[]
  | Order
  | Order[]
  // ... and many other types

export interface PrixResponse {
  success: boolean;  // Indicates if the operation was successful
  message: string;   // A human-readable message about the outcome
  result?: PrixResult;     // The strongly-typed data payload (optional)
}
`,
    successExample: `
// --- File: account/accountServices.ts ---
import { PrixResponse } from "../types/responseModel.ts";
import { Account } from "./accountModel.ts";

export const checkBalance = async (id: string): Promise<PrixResponse> => {
  try {
    const accounts = accountCollection();
    const account = await accounts.findOne({ _id: id });

    if (account) {
      // ✅ SUCCESS RESPONSE
      return {
        success: true,
        message: "Wallet found. Balance: " + account.balance,
        result: account, // The found document is the payload
      };
    } else {
      // ❌ FAILED RESPONSE (Controlled Failure)
      // This is not an error, it's an expected outcome.
      return {
        success: false,
        message: "Wallet not found.",
        // No 'result' key needed for this type of failure
      };
    }
  } catch (error) {
    // ❌ FAILED RESPONSE (Exception)
    // This handles unexpected database errors, etc.
    const errorMsg = error instanceof Error ? error.message : String(error);
    return {
      success: false,
      message: \`An error occurred: \${errorMsg}\`,
    };
  }
};
`,
    controllerUsageExample: `
// --- File: account/accountControllers.ts ---

export const createAccount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // ... permission check logic ...

    const account = { /* ... account data ... */ };

    // 1. The controller calls the service function
    const result = await accountServices.createAndAssignAccount(
      req.body.email,
      account
    );

    // 2. The 'success' flag is used to determine the HTTP status code
    //    201 (Created) for success, 400 (Bad Request) for failure.
    // 3. The entire 'result' object is sent to the client.
    res.status(result.success ? 201 : 400).send(result);

  } catch (e) {
    // Catches unexpected errors not handled by the service
    next(e);
  }
};
`,
    frontendExample: `
// --- Example Frontend Code (e.g., in a React component) ---

async function handleCreateAccount(email, balance) {
  try {
    const response = await fetch('/api/account/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, balance }),
    });

    // The backend always returns JSON, even for errors
    const data = await response.json(); // data is our PrixResponse object

    if (data.success) {
      // Operation was successful
      console.log('Success:', data.message);
      // The new account object is in data.result
      displayNewAccount(data.result);
      showToast('Account created!', 'success');
    } else {
      // Operation failed, but gracefully
      console.error('API Error:', data.message);
      // Show the user-friendly error message from the backend
      showToast(data.message, 'error');
    }
  } catch (networkError) {
    // Handles network issues or if the server is down
    console.error('Network Error:', networkError);
    showToast('Could not connect to the server.', 'error');
  }
}
`
};