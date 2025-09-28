const en = {
    // --- Dev Content ---
    dev: {
        title: "The Service Layer",
        description: "The Service Layer is the architectural heart of the Prixelart backend. All core business logic, data manipulation, and interactions between different parts of the application are orchestrated within files named `*Services.ts`.",
        
        corePrincipleTitle: "Core Principle: Separation of Concerns",
        corePrincipleP1: "The fundamental rule for the service layer is that it must be completely decoupled from the transport layer (in our case, HTTP). This means a service function:",
        corePrincipleAlert: "A service function should be able to run successfully whether it's called from an Express controller, a scheduled cron job, a command-line script, or another service. It knows nothing about `req`, `res`, `next`, or HTTP status codes.",
        
        responsibilitiesTitle: "Key Responsibilities",
        responsibilities: [
            { title: "Implementing Business Rules", desc: "e.g., Calculating a commission, validating if a discount is applicable." },
            { title: "Data Validation & Manipulation", desc: "Ensuring input data is valid before interacting with the database." },
            { title: "Orchestrating Operations", desc: "Calling other services and managing multi-step processes, often within a database transaction." },
            { title: "Interacting with the Database", desc: "All database queries (CRUD operations) are executed from the service layer." }
        ],
        responsibilitiesAlertTitle: "What a Service Should NOT Do",
        responsibilitiesAlert: "A service function should never directly access the Express `req` or `res` objects. It should not send HTTP responses or status codes. All input is received as plain arguments, and all output is returned in a standardized `PrixResponse` object.",

        returnTypeTitle: "Standard Return Type",
        returnTypeP1: "Every service function must return a `Promise<PrixResponse>`. This standardized interface ensures consistency across the application.",

        exampleSectionTitle: "Service Layer in Action: A Detailed Example",
        exampleSectionP1: "The `updateOrderAndProcessCommissions` function from `order/orderService.ts` is a perfect example of a complex service. It's responsible for not just updating an order, but also for triggering a critical financial workflow: paying commissions to artists. Let's break down its responsibilities step-by-step.",
        exampleSteps: [
            { title: "1. Establish a Database Transaction", desc: "To ensure data integrity, the entire operation is wrapped in a transaction. If any step fails, all changes are rolled back, preventing partial updates (e.g., updating an order but failing to pay the commission)." },
            { title: "2. Access Database Collections", desc: "The service gets direct access to the MongoDB collections it needs to interact with, such as `orders`, `movements`, and `accounts`." },
            { title: "3. Perform the Initial Update", desc: "The first action is to apply the requested updates to the order document itself." },
            { title: "4. Check Business Rules", desc: "This is the core logic. The service checks if the order meets the specific criteria for commission processing: its status must be `Finished`, its payment status must be `Paid`, and it must not have been processed before (`commissionsProcessed` flag)." },
            { title: "5. Iterate and Apply Complex Logic", desc: "The service loops through each item in the order. For each one, it retrieves the associated Art object to determine the correct commission rate (either a custom rate on the art piece or a default value)." },
            { title: "6. Orchestrate Cross-Module Interaction", desc: "The service calls `readUserByUsername` (from `userServices`) to find the artist's account. It then creates a `Movement` record and updates the artist's `Account` balance. This demonstrates how one service orchestrates actions across multiple application domains." },
            { title: "7. Mark as Processed", desc: "To prevent accidental double-payments in the future, the service sets the `commissionsProcessed` flag on the order to `true`." },
            { title: "8. Commit the Transaction", desc: "If all the previous steps complete without any errors, the transaction is committed, making all the database changes permanent." },
            { title: "9. Rollback on Failure", desc: "The `catch` block ensures that if any error occurs at any step, `session.abortTransaction()` is called. This reverts all changes made within the transaction, leaving the database in a consistent state." },
            { title: "10. Clean Up", desc: "The `finally` block guarantees that the database session is closed, regardless of whether the transaction succeeded or failed." }
        ],
        exampleSectionP2: "Here is the full, annotated code for reference:"
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "La Capa de Servicio",
        description: "La Capa de Servicio es el corazón arquitectónico del backend de Prixelart. Toda la lógica de negocio principal, la manipulación de datos y las interacciones entre diferentes partes de la aplicación se orquestan dentro de archivos llamados `*Services.ts`.",
        
        corePrincipleTitle: "Principio Clave: Separación de Conceptos",
        corePrincipleP1: "La regla fundamental para la capa de servicio es que debe estar completamente desacoplada de la capa de transporte (en nuestro caso, HTTP). Esto significa que una función de servicio:",
        corePrincipleAlert: "Una función de servicio debe poder ejecutarse con éxito ya sea que se llame desde un controlador de Express, una tarea programada (cron job), un script de línea de comandos u otro servicio. No sabe nada sobre `req`, `res`, `next` o códigos de estado HTTP.",
        
        responsibilitiesTitle: "Responsabilidades Clave",
        responsibilities: [
            { title: "Implementar Reglas de Negocio", desc: "p. ej., Calcular una comisión, validar si un descuento es aplicable." },
            { title: "Validación y Manipulación de Datos", desc: "Asegurar que los datos de entrada sean válidos antes de interactuar con la base de datos." },
            { title: "Orquestar Operaciones", desc: "Llamar a otros servicios y gestionar procesos de varios pasos, a menudo dentro de una transacción de base de datos." },
            { title: "Interactuar con la Base de Datos", desc: "Todas las consultas a la base de datos (operaciones CRUD) se ejecutan desde la capa de servicio." }
        ],
        responsibilitiesAlertTitle: "Lo que un Servicio NO Debe Hacer",
        responsibilitiesAlert: "Una función de servicio nunca debe acceder directamente a los objetos `req` o `res` de Express. No debe enviar respuestas ni códigos de estado HTTP. Toda la entrada se recibe como argumentos simples, y toda la salida se devuelve en un objeto `PrixResponse` estandarizado.",

        returnTypeTitle: "Tipo de Retorno Estándar",
        returnTypeP1: "Cada función de servicio debe devolver una `Promise<PrixResponse>`. Esta interfaz estandarizada asegura la consistencia en toda la aplicación.",

        exampleSectionTitle: "La Capa de Servicio en Acción: Un Ejemplo Detallado",
        exampleSectionP1: "La función `updateOrderAndProcessCommissions` de `order/orderService.ts` es un ejemplo perfecto de un servicio complejo. Es responsable no solo de actualizar una orden, sino también de activar un flujo de trabajo financiero crítico: pagar comisiones a los artistas. Analicemos sus responsabilidades paso a paso.",
        exampleSteps: [
            { title: "1. Establecer una Transacción de Base de Datos", desc: "Para garantizar la integridad de los datos, toda la operación se envuelve en una transacción. Si algún paso falla, todos los cambios se revierten, evitando actualizaciones parciales (p. ej., actualizar una orden pero no pagar la comisión)." },
            { title: "2. Acceder a las Colecciones de la Base de Datos", desc: "El servicio obtiene acceso directo a las colecciones de MongoDB con las que necesita interactuar, como `orders`, `movements` y `accounts`." },
            { title: "3. Realizar la Actualización Inicial", desc: "La primera acción es aplicar las actualizaciones solicitadas al propio documento de la orden." },
            { title: "4. Verificar Reglas de Negocio", desc: "Esta es la lógica central. El servicio comprueba si la orden cumple con los criterios específicos para el procesamiento de comisiones: su estado debe ser `Finished`, su estado de pago debe ser `Paid` y no debe haber sido procesada antes (indicador `commissionsProcessed`)." },
            { title: "5. Iterar y Aplicar Lógica Compleja", desc: "El servicio recorre cada artículo de la orden. Para cada uno, recupera el objeto de Arte asociado para determinar la tasa de comisión correcta (ya sea una tasa personalizada en la pieza de arte o un valor predeterminado)." },
            { title: "6. Orquestar la Interacción entre Módulos", desc: "El servicio llama a `readUserByUsername` (de `userServices`) para encontrar la cuenta del artista. Luego, crea un registro de `Movement` y actualiza el saldo de la `Account` del artista. Esto demuestra cómo un servicio orquesta acciones en múltiples dominios de la aplicación." },
            { title: "7. Marcar como Procesado", desc: "Para evitar pagos dobles accidentales en el futuro, el servicio establece el indicador `commissionsProcessed` en la orden a `true`." },
            { title: "8. Confirmar la Transacción (Commit)", desc: "Si todos los pasos anteriores se completan sin errores, la transacción se confirma (commit), haciendo permanentes todos los cambios en la base de datos." },
            { title: "9. Revertir en Caso de Falla (Rollback)", desc: "El bloque `catch` asegura que si ocurre algún error en cualquier paso, se llama a `session.abortTransaction()`. Esto revierte todos los cambios realizados dentro de la transacción, dejando la base de datos en un estado consistente." },
            { title: "10. Limpieza", desc: "El bloque `finally` garantiza que la sesión de la base de datos se cierre, independientemente de si la transacción tuvo éxito o falló." }
        ],
        exampleSectionP2: "Aquí está el código completo y anotado como referencia:"
    }
};

export const content = { en, es };

export const codeBlocks = {
    prixResponseInterface: `
export interface PrixResponse {
  success: boolean; // Was the operation successful?
  message: string;  // A user-friendly message describing the outcome.
  result?: any;     // The data payload (e.g., the created order, a list of products).
}`,
    serviceExample: `
// --- File: order/orderService.ts ---
import { Collection, ObjectId } from "mongodb";
import { Order, OrderStatus, GlobalPaymentStatus } from "./orderModel.ts";
import { PrixResponse } from "../types/responseModel.ts";
import { getDb, getMongoClient } from "../mongo.ts";
import { Movement } from "../movements/movementModel.ts";
import { User } from "../user/userModel.ts";
import { readUserByUsername } from "../user/userServices/userServices.ts";
// ... other imports

// This function contains complex business logic.
// It can be called from an HTTP controller, a scheduled job, or another service.
export const updateOrderAndProcessCommissions = async (
  orderId: string,
  updateData: Partial<Order>,
  adminUsername: string
): Promise<PrixResponse> => {
  
  // 1. ESTABLISH A DATABASE TRANSACTION FOR DATA INTEGRITY
  const client = getMongoClient();
  const session = client.startSession();

  try {
    session.startTransaction();

    // 2. GET DB COLLECTIONS
    const orders = orderCollection();
    const movements = movementCollection();
    const accounts = accountCollection();

    // 3. PERFORM THE INITIAL UPDATE
    const updatedOrder = await orders.findOneAndUpdate(
      { _id: new ObjectId(orderId) },
      { $set: updateData },
      { returnDocument: "after", session }
    );

    if (!updatedOrder) {
      throw new Error("Order not found or could not be updated.");
    }

    // 4. CHECK BUSINESS RULES: Should commissions be processed?
    const isOrderFinished = updatedOrder.status?.slice(-1)[0]?.[0] === OrderStatus.Finished;
    const isOrderPaid = updatedOrder.payment?.status?.slice(-1)[0]?.[0] === GlobalPaymentStatus.Paid;
    
    if (isOrderFinished && isOrderPaid && !updatedOrder.commissionsProcessed) {
      console.log(\`Processing commissions for order \${updatedOrder.number}...\`);

      // 5. ITERATE AND PERFORM COMPLEX LOGIC (e.g., calculate commissions for each item)
      for (const line of updatedOrder.lines) {
        // ... logic to get the art details and calculate commission rate ...
        const commissionRate = 0.10; // Example rate from actual art object
        const paymentAmount = line.subtotal * commissionRate;

        // 6. INTERACT WITH OTHER MODULES (Users, Movements, Accounts)
        const prixerResult = await readUserByUsername(line.item.art.prixerUsername);
        const prixerUser = prixerResult.result as User;

        if (paymentAmount > 0 && prixerUser?.account) {
          const commissionMovement: Movement = { /* ... movement data ... */ };
          
          // Create a new movement record
          await movements.insertOne(commissionMovement, { session });
          
          // Update the prixer's account balance
          await accounts.updateOne(
            { _id: prixerUser.account },
            { $inc: { balance: commissionMovement.value } },
            { session }
          );
        }
      }

      // 7. MARK THE ORDER AS PROCESSED to prevent double payments
      await orders.updateOne(
        { _id: new ObjectId(orderId) },
        { $set: { commissionsProcessed: true } },
        { session }
      );
    }
    
    // 8. COMMIT THE TRANSACTION if all operations succeed
    await session.commitTransaction();

    return {
      success: true,
      message: "Order updated successfully.",
      result: updatedOrder,
    };

  } catch (e: unknown) {
    // 9. ROLLBACK THE TRANSACTION if any operation fails
    await session.abortTransaction();
    const msg = e instanceof Error ? e.message : String(e);
    return { success: false, message: \`Transaction Error: \${msg}\` };
  } finally {
    // 10. ALWAYS END THE SESSION
    await session.endSession();
  }
};
`
};