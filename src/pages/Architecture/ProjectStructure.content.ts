//--- File: src/pages/Architecture/ProjectStructure.content.ts ---

// This file holds all the translatable content for the ProjectStructure page.

const en = {
    title: "Project Structure",
    description: "The Prixelart backend is organized into a modular, feature-based architecture. This design promotes a strong separation of concerns, which leads to a codebase that is predictable, maintainable, and easier for new developers to understand.",

    highLevel: {
        title: "High-Level Directory Structure",
        description: "The project is divided into two main categories: **Feature Modules** and **Core & Shared** files.",
        featureModules: "Feature Modules",
        featureModulesDesc: "Self-contained directories for each major feature (e.g., `account`, `product`, `order`).",
        coreShared: "Core & Shared",
        coreSharedDesc: "Application-wide logic, configuration, and types (e.g., `server.ts`, `mongo.ts`, `/types`).",
    },

    moduleAnatomy: {
        title: "Anatomy of a Feature Module",
        description: "Most feature directories follow a consistent and predictable file structure. This convention makes it easy to locate code. Let's use the `account` module as an example:",
        modelTitle: "`*Model.ts`",
        modelDesc: "Defines the data structure and types for the module using TypeScript interfaces. This is the single source of truth for the shape of the data (e.g., the `Account` interface).",
        servicesTitle: "`*Services.ts`",
        servicesDesc: "The heart of the module. It contains all business logic, database queries, and interactions with other services. It is completely agnostic of the HTTP layer.",
        controllersTitle: "`*Controllers.ts`",
        controllersDesc: "The bridge between the HTTP layer and the service layer. Controllers parse incoming requests (req), validate permissions, call the appropriate service functions, and send the HTTP response (res).",
        routesTitle: "`*Routes.ts`",
        routesDesc: "Defines the API endpoints. It maps HTTP methods (GET, POST, etc.) and URL paths to specific controller functions. This is also where middleware, like `adminAuthControllers.ensureAuthenticated`, is applied to protect endpoints.",
    },

    coreFiles: {
        title: "Core & Shared Files",
        description: "A few files at the root level are critical for the application's operation:",
        serverTitle: "server.ts",
        serverDesc: "The main entry point of the application. It sets up the Express server, configures CORS, sessions, middleware, the TUS file upload server, and imports all the feature routes.",
        mongoTitle: "mongo.ts",
        mongoDesc: "Manages the MongoDB connection. It exports singleton functions (`getDb`, `getMongoClient`) to ensure the entire application shares a single, efficient database connection pool.",
        typesTitle: "/types/responseModel.ts",
        typesDesc: "Defines the standardized `PrixResponse` interface used by almost every service function. This enforces a consistent response shape (`{ success, message, result }`) across the entire API, improving predictability.",
    },

    dataFlow: {
        title: "The Data Flow: From Request to Response",
        description: "This structure creates a clear, one-way data flow that is easy to trace and debug:",
        flowDiagram: "Client Request → Routes → Controller → Service → Database → Service → Controller → Client Response",
        separationIntro: "This ensures that concerns are neatly separated:",
        routesConcern: "• **Routes** only care about URLs and methods.",
        controllersConcern: "• **Controllers** only care about HTTP context (`req`, `res`).",
        servicesConcern: "• **Services** only care about business logic and data manipulation, completely unaware of HTTP.",
    },

    controllerExample: {
        title: "Controller Example",
        description: "Notice how the controller is \"thin.\" It's responsible for the HTTP context: checking permissions from the request, extracting data, and passing it to the service. It doesn't know *how* an account is created, only that it needs to call the service to do it.",
    },

    serviceExample: {
        title: "Service Example",
        description: "The service contains the \"heavy lifting\" and complex logic. Here, it manages a database transaction across two different collections (`accounts` and `users`) to ensure data integrity—if one operation fails, both are rolled back. It returns a standard `PrixResponse` object and knows nothing about Express, `req`, or `res`.",
    },
};

const es = {
    title: "Estructura del Proyecto",
    description: "El backend de Prixelart está organizado en una arquitectura modular basada en funcionalidades. Este diseño promueve una fuerte separación de conceptos, lo que resulta en un código base predecible, mantenible y más fácil de entender para nuevos desarrolladores.",

    highLevel: {
        title: "Estructura de Directorios de Alto Nivel",
        description: "El proyecto se divide en dos categorías principales: **Módulos de Funcionalidad** y archivos **Centrales y Compartidos**.",
        featureModules: "Módulos de Funcionalidad",
        featureModulesDesc: "Directorios autocontenidos para cada funcionalidad principal (p. ej., `account`, `product`, `order`).",
        coreShared: "Centrales y Compartidos",
        coreSharedDesc: "Lógica, configuración y tipos para toda la aplicación (p. ej., `server.ts`, `mongo.ts`, `/types`).",
    },

    moduleAnatomy: {
        title: "Anatomía de un Módulo de Funcionalidad",
        description: "La mayoría de los directorios de funcionalidades siguen una estructura de archivos consistente y predecible. Esta convención facilita la localización del código. Usemos el módulo `account` como ejemplo:",
        modelTitle: "`*Model.ts`",
        modelDesc: "Define la estructura de datos y los tipos para el módulo usando interfaces de TypeScript. Es la única fuente de verdad para la forma de los datos (p. ej., la interfaz `Account`).",
        servicesTitle: "`*Services.ts`",
        servicesDesc: "El corazón del módulo. Contiene toda la lógica de negocio, las consultas a la base de datos y las interacciones con otros servicios. Es completamente agnóstico de la capa HTTP.",
        controllersTitle: "`*Controllers.ts`",
        controllersDesc: "El puente entre la capa HTTP y la capa de servicio. Los controladores procesan las solicitudes entrantes (req), validan permisos, llaman a las funciones de servicio apropiadas y envían la respuesta HTTP (res).",
        routesTitle: "`*Routes.ts`",
        routesDesc: "Define los endpoints de la API. Mapea métodos HTTP (GET, POST, etc.) y rutas URL a funciones de controlador específicas. Aquí también se aplican middlewares, como `adminAuthControllers.ensureAuthenticated`, para proteger los endpoints.",
    },

    coreFiles: {
        title: "Archivos Centrales y Compartidos",
        description: "Algunos archivos en el nivel raíz son críticos para la operación de la aplicación:",
        serverTitle: "server.ts",
        serverDesc: "El punto de entrada principal de la aplicación. Configura el servidor Express, CORS, sesiones, middlewares, el servidor de carga de archivos TUS, e importa todas las rutas de las funcionalidades.",
        mongoTitle: "mongo.ts",
        mongoDesc: "Gestiona la conexión con MongoDB. Exporta funciones singleton (`getDb`, `getMongoClient`) para asegurar que toda la aplicación comparta un único y eficiente pool de conexiones a la base de datos.",
        typesTitle: "/types/responseModel.ts",
        typesDesc: "Define la interfaz estandarizada `PrixResponse` utilizada por casi todas las funciones de servicio. Esto impone una forma de respuesta consistente (`{ success, message, result }`) en toda la API, mejorando la previsibilidad.",
    },

    dataFlow: {
        title: "El Flujo de Datos: De la Solicitud a la Respuesta",
        description: "Esta estructura crea un flujo de datos claro y unidireccional que es fácil de rastrear y depurar:",
        flowDiagram: "Solicitud Cliente → Rutas → Controlador → Servicio → Base de Datos → Servicio → Controlador → Respuesta Cliente",
        separationIntro: "Esto asegura que los conceptos estén claramente separados:",
        routesConcern: "• Las **Rutas** solo se preocupan de las URLs y los métodos.",
        controllersConcern: "• Los **Controladores** solo se preocupan del contexto HTTP (`req`, `res`).",
        servicesConcern: "• Los **Servicios** solo se preocupan de la lógica de negocio y la manipulación de datos, sin tener conocimiento alguno de HTTP.",
    },

    controllerExample: {
        title: "Ejemplo de Controlador",
        description: "Observa cómo el controlador es \"ligero\". Es responsable del contexto HTTP: verificar permisos de la solicitud, extraer datos y pasarlos al servicio. No sabe *cómo* se crea una cuenta, solo que necesita llamar al servicio para hacerlo.",
    },

    serviceExample: {
        title: "Ejemplo de Servicio",
        description: "El servicio contiene el \"trabajo pesado\" y la lógica compleja. Aquí, gestiona una transacción de base de datos a través de dos colecciones diferentes (`accounts` y `users`) para garantizar la integridad de los datos; si una operación falla, ambas se revierten. Devuelve un objeto `PrixResponse` estándar y no sabe nada sobre Express, `req` o `res`.",
    },
};

export const content = { en, es };

export const codeBlocks = {
    directoryStructure: `
/account
├── accountControllers.ts
├── accountModel.ts
├── accountRoutes.ts
└── accountServices.ts
`,
    controllerExample: `
// --- File: account/accountControllers.ts ---

import { Request, Response, NextFunction } from "express"
import * as accountServices from "./accountServices.ts"
import { nanoid } from "nanoid"

export const createAccount = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // 1. Check for specific permissions attached to the request object.
    if (!req.permissions?.movement.createWallet) {
      res.send({
        success: false,
        message: "No tienes permiso para leer Billeteras.",
      })
      return
    }

    // 2. Construct the data object, generating a unique ID.
    const account = {
      _id: nanoid(24),
      balance: req.body?.balance || 0,
    }

    // 3. Call the service layer to perform the core business logic.
    const result = await accountServices.createAndAssignAccount(
      req.body.email,
      account
    )

    // 4. Send the response from the service back to the client.
    res.status(result.success ? 201 : 400).send(result)
  } catch (e) {
    // 5. Pass any errors to the global error handler.
    next(e)
  }
}
`,
    serviceExample: `
// --- File: account/accountServices.ts ---

import { Collection, ObjectId } from "mongodb"
import { PrixResponse } from "../types/responseModel.ts"
import { Account } from "./accountModel.ts"
import { User } from "../user/userModel.ts"
import { getDb, getMongoClient } from "../mongo.ts"

// Contains all business logic and database interactions.
export const createAndAssignAccount = async (
  email: string,
  accountData: Account
): Promise<PrixResponse> => {
  if (!email) {
    return { success: false, message: "El email del usuario es requerido." };
  }

  // 1. Get a MongoDB client and start a session for a transaction.
  const client = getMongoClient();
  const session = client.startSession();

  let response: PrixResponse = { success: false, message: "La operación no se completó." };

  try {
    // 2. Start the transaction to ensure atomicity.
    session.startTransaction();

    const accounts = accountCollection();
    const users = usersCollection();

    // 3. First operation: Insert the new account document.
    await accounts.insertOne(accountData, { session });

    // 4. Second operation: Update the user document to link the new account.
    const addAccountResult = await users.updateOne(
      { email: email },
      { $set: { account: accountData._id } },
      { session }
    );

    // 5. If the user wasn't found, the transaction must fail.
    if (addAccountResult.matchedCount === 0) {
      throw new Error(\`No se encontró ningún usuario con el email: \${email}\`);
    }

    // 6. If both operations succeed, commit the transaction.
    await session.commitTransaction();

    response = {
      success: true,
      message: "Wallet creada y asignada al usuario exitosamente.",
      result: { ...accountData },
    };

  } catch (e: unknown) {
    // 7. If any operation fails, abort the entire transaction.
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    const msg = e instanceof Error ? e.message : String(e);
    response = { success: false, message: \`Error en la transacción: \${msg}\` };
    
  } finally {
    // 8. Always end the session, regardless of outcome.
    await session.endSession();
  }

  return response;
};
`
};