// This file holds all the translatable content for the ApiDiscountsSurcharges page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Discounts & Surcharges",
        description: "This section covers the API endpoints for managing price adjustments. Discounts reduce the price of items, while Surcharges increase it. Both systems are highly flexible, allowing for targeted and scheduled price modifications.",
        coreConcept: "<strong>Core Concept:</strong> Both Discounts and Surcharges can be applied globally, to specific products/arts, or be overridden for specific users or groups. Their `active` status and optional `dateRange` determine if they are currently in effect.",

        sharedModelTitle: "Shared Data Model: ApplicableEntity",
        sharedModelDesc: "This model is used within both Discounts and Surcharges for `entityOverrides` and `recipients` to define specific rules or beneficiaries.",

        discountsTitle: "Discounts",
        discountsDesc: "Discounts are used to reduce the price of items in an order. They can be a fixed amount or a percentage.",

        createDiscountTitle: "Create Discount",
        createDiscountDesc: "Creates a new discount rule.",
        readDiscountsTitle: "Read Discounts",
        readAllActiveDiscountsDesc: "Gets all currently active discounts. (Authentication: Public)",
        readAllDiscountsDesc: "Gets all discounts, regardless of status. (Authentication: Admin JWT Required)",
        readDiscountByIdDesc: "Gets a single discount by its ID. (Authentication: Admin JWT Required)",
        updateDiscountTitle: "Update Discount",
        updateDiscountDesc: "Updates an existing discount rule. The request body should contain a partial `Discount` object with the fields to be changed.",
        deleteDiscountTitle: "Delete Discount",
        deleteDiscountDesc: "Permanently deletes a discount rule.",

        surchargesTitle: "Surcharges",
        surchargesDesc: "Surcharges are used to add extra costs to items, often for special materials, licensing, or customizations.",

        createSurchargeTitle: "Create Surcharge",
        createSurchargeDesc: "Creates a new surcharge rule.",
        readSurchargesTitle: "Read Surcharges",
        readAllActiveSurchargesDesc: "Gets all currently active surcharges. (Authentication: Public)",
        readAllSurchargesDesc: "Gets all surcharges, regardless of status. (Authentication: Admin JWT Required)",
        readSurchargeByIdDesc: "Gets a single surcharge by its ID. (Authentication: Admin JWT Required)",
        updateSurchargeTitle: "Update Surcharge",
        updateSurchargeDesc: "Updates an existing surcharge rule. The request body should contain a partial `Surcharge` object.",
        deleteSurchargeTitle: "Delete Surcharge",
        deleteSurchargeDesc: "Permanently deletes a surcharge rule.",

        labels: {
            auth: "Authentication:",
            adminJwt: "Admin JWT required.",
            permission: "Permission Required:",
            reqBody: "Request Body:",
            successResponse201: "Successful Response (201):",
            pathParams: "Path Parameters:",
            paramId: "id (string)",
            paramIdDesc: "The `_id` of the document to update/delete."
        }
    },
    // --- Business Content ---
    business: {
        title: "Promotions & Price Adjustments",
        description: "This module provides powerful tools to dynamically adjust the prices of products. This is essential for running marketing campaigns, offering special sales, or applying extra charges for customizations. These settings are typically managed in the \"Promotions\" or \"Price Rules\" section of the admin panel.",

        whatAreAdjustmentsTitle: "What Are Price Adjustments?",
        whatAreAdjustmentsDesc: "The system offers two types of price adjustments, each serving a different business need:",
        discountTitle: "Discounts",
        discountDesc: "Used to reduce the price of an item. Perfect for sales, special offers, or customer-specific promotions.",
        surchargeTitle: "Surcharges",
        surchargeDesc: "Used to add an extra cost to an item. Ideal for special materials, licensing fees for exclusive art, or customization charges.",

        keyFeaturesTitle: "Key Features & Capabilities",
        feature1Title: "Flexible Calculation",
        feature1Desc: "Adjustments can be a fixed amount (e.g., $5 off) or a percentage (e.g., 15% off).",
        feature2Title: "Precise Targeting",
        feature2Desc: "You can apply an adjustment to all products, a specific product, or even a single product variant (like only the 'Large' size of a t-shirt).",
        feature3Title: "Scheduled Campaigns",
        feature3Desc: "Set a start and end date for any adjustment. This allows you to plan promotions like a 'Black Friday Sale' in advance, and the system will automatically apply it only during that time.",
        feature4Title: "Personalized Offers",
        feature4Desc: "Create special discounts that apply only to a specific customer or a group of customers (e.g., 'VIP Members').",

        autoCalcAlertTitle: "Automatic Calculation:",
        autoCalcAlertDesc: "All active adjustments are calculated automatically in the customer's shopping cart and at checkout, ensuring accurate pricing without manual intervention.",

        useCasesTitle: "Example Use Cases",
        useCase1Title: "Holiday Sale (Discount)",
        useCase1Desc: "A business wants to run a 20% discount on all items in the \"Decoración\" category for December. An administrator creates a \"Holiday Decor Sale\" discount, sets it to 20%, targets the \"Decoración\" category, and schedules it to run from December 1st to December 31st.",
        useCase2Title: "Exclusive Art Fee (Surcharge)",
        useCase2Desc: "An artist provides a limited-edition piece and requires an additional $50 licensing fee. An administrator creates a surcharge named \"Exclusive Art License\", sets it to a fixed amount of $50, and targets it to apply only to that specific piece of art. The extra funds can even be directed to the artist's wallet using the `recipients` feature.",
        useCase3Title: "VIP Customer Discount (Advanced)",
        useCase3Desc: "A company wants to reward its top customer, \"Jane Doe,\" with a permanent 10% discount on all purchases. An admin creates a \"VIP Customer\" discount of 10% that applies to all products. Then, within that discount's settings, they add an \"Entity Override\" specifically for Jane Doe's user ID, ensuring only she receives this special pricing."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Descuentos y Recargos",
        description: "Esta sección cubre los endpoints de la API para gestionar ajustes de precios. Los descuentos reducen el precio de los artículos, mientras que los recargos lo aumentan. Ambos sistemas son muy flexibles, permitiendo modificaciones de precios dirigidas y programadas.",
        coreConcept: "<strong>Concepto Clave:</strong> Tanto los Descuentos como los Recargos pueden aplicarse globalmente, a productos/artes específicos, o ser sobreescritos para usuarios o grupos específicos. Su estado `active` y el `dateRange` opcional determinan si están actualmente en efecto.",

        sharedModelTitle: "Modelo de Datos Compartido: ApplicableEntity",
        sharedModelDesc: "Este modelo se utiliza tanto en Descuentos como en Recargos para `entityOverrides` y `recipients` para definir reglas o beneficiarios específicos.",

        discountsTitle: "Descuentos",
        discountsDesc: "Los descuentos se utilizan para reducir el precio de los artículos en un pedido. Pueden ser una cantidad fija o un porcentaje.",

        createDiscountTitle: "Crear Descuento",
        createDiscountDesc: "Crea una nueva regla de descuento.",
        readDiscountsTitle: "Leer Descuentos",
        readAllActiveDiscountsDesc: "Obtiene todos los descuentos actualmente activos. (Autenticación: Pública)",
        readAllDiscountsDesc: "Obtiene todos los descuentos, independientemente de su estado. (Autenticación: Se requiere JWT de Admin)",
        readDiscountByIdDesc: "Obtiene un único descuento por su ID. (Autenticación: Se requiere JWT de Admin)",
        updateDiscountTitle: "Actualizar Descuento",
        updateDiscountDesc: "Actualiza una regla de descuento existente. El cuerpo de la solicitud debe contener un objeto `Discount` parcial con los campos a cambiar.",
        deleteDiscountTitle: "Eliminar Descuento",
        deleteDiscountDesc: "Elimina permanentemente una regla de descuento.",

        surchargesTitle: "Recargos",
        surchargesDesc: "Los recargos se utilizan para añadir costos adicionales a los artículos, a menudo por materiales especiales, licencias o personalizaciones.",

        createSurchargeTitle: "Crear Recargo",
        createSurchargeDesc: "Crea una nueva regla de recargo.",
        readSurchargesTitle: "Leer Recargos",
        readAllActiveSurchargesDesc: "Obtiene todos los recargos actualmente activos. (Autenticación: Pública)",
        readAllSurchargesDesc: "Obtiene todos los recargos, independientemente de su estado. (Autenticación: Se requiere JWT de Admin)",
        readSurchargeByIdDesc: "Obtiene un único recargo por su ID. (Autenticación: Se requiere JWT de Admin)",
        updateSurchargeTitle: "Actualizar Recargo",
        updateSurchargeDesc: "Actualiza una regla de recargo existente. El cuerpo de la solicitud debe contener un objeto `Surcharge` parcial.",
        deleteSurchargeTitle: "Eliminar Recargo",
        deleteSurchargeDesc: "Elimina permanentemente una regla de recargo.",

        labels: {
            auth: "Autenticación:",
            adminJwt: "Se requiere JWT de Admin.",
            permission: "Permiso Requerido:",
            reqBody: "Cuerpo de la Solicitud:",
            successResponse201: "Respuesta Exitosa (201):",
            pathParams: "Parámetros de Ruta:",
            paramId: "id (string)",
            paramIdDesc: "El `_id` del documento a actualizar/eliminar."
        }
    },
    // --- Business Content ---
    business: {
        title: "Promociones y Ajustes de Precios",
        description: "Este módulo proporciona herramientas potentes para ajustar dinámicamente los precios de los productos. Esto es esencial para ejecutar campañas de marketing, ofrecer ventas especiales o aplicar cargos adicionales por personalizaciones. Estos ajustes se gestionan normalmente en la sección \"Promociones\" o \"Reglas de Precios\" del panel de administración.",

        whatAreAdjustmentsTitle: "¿Qué son los Ajustes de Precios?",
        whatAreAdjustmentsDesc: "El sistema ofrece dos tipos de ajustes de precios, cada uno para una necesidad de negocio diferente:",
        discountTitle: "Descuentos",
        discountDesc: "Se utilizan para reducir el precio de un artículo. Perfectos para rebajas, ofertas especiales o promociones específicas para clientes.",
        surchargeTitle: "Recargos",
        surchargeDesc: "Se utilizan para añadir un costo extra a un artículo. Ideal para materiales especiales, tarifas de licencia para arte exclusivo o cargos por personalización.",

        keyFeaturesTitle: "Características y Capacidades Clave",
        feature1Title: "Cálculo Flexible",
        feature1Desc: "Los ajustes pueden ser una cantidad fija (p. ej., $5 de descuento) o un porcentaje (p. ej., 15% de descuento).",
        feature2Title: "Focalización Precisa",
        feature2Desc: "Puede aplicar un ajuste a todos los productos, a un producto específico, o incluso a una única variante de producto (como solo la talla 'Grande' de una camiseta).",
        feature3Title: "Campañas Programadas",
        feature3Desc: "Establezca una fecha de inicio y fin para cualquier ajuste. Esto le permite planificar promociones como una 'Venta de Black Friday' por adelantado, y el sistema la aplicará automáticamente solo durante ese tiempo.",
        feature4Title: "Ofertas Personalizadas",
        feature4Desc: "Cree descuentos especiales que se apliquen solo a un cliente específico o a un grupo de clientes (p. ej., 'Miembros VIP').",

        autoCalcAlertTitle: "Cálculo Automático:",
        autoCalcAlertDesc: "Todos los ajustes activos se calculan automáticamente en el carrito de compras del cliente y al finalizar la compra, garantizando precios precisos sin intervención manual.",

        useCasesTitle: "Ejemplos de Casos de Uso",
        useCase1Title: "Venta Navideña (Descuento)",
        useCase1Desc: "Una empresa quiere aplicar un descuento del 20% en todos los artículos de la categoría \"Decoración\" durante diciembre. Un administrador crea un descuento \"Venta de Decoración Navideña\", lo establece en 20%, lo dirige a la categoría \"Decoración\" y lo programa para que se ejecute del 1 al 31 de diciembre.",
        useCase2Title: "Tarifa de Arte Exclusivo (Recargo)",
        useCase2Desc: "Un artista proporciona una pieza de edición limitada y requiere una tarifa de licencia adicional de $50. Un administrador crea un recargo llamado \"Licencia de Arte Exclusivo\", lo establece en una cantidad fija de $50 y lo dirige para que se aplique solo a esa pieza de arte específica. Los fondos adicionales pueden incluso dirigirse a la billetera del artista utilizando la función `recipients`.",
        useCase3Title: "Descuento para Cliente VIP (Avanzado)",
        useCase3Desc: "Una empresa quiere recompensar a su mejor cliente, \"Jane Doe,\" con un descuento permanente del 10% en todas sus compras. Un administrador crea un descuento \"Cliente VIP\" del 10% que se aplica a todos los productos. Luego, dentro de la configuración de ese descuento, añade un \"Entity Override\" específicamente para el ID de usuario de Jane Doe, asegurando que solo ella reciba este precio especial."
    }
};

export const content = { en, es };

export const codeBlocks = {
    applicableEntityModel: `
// This interface is shared by both Discounts and Surcharges
// It defines a specific rule for an entity (like a user or prixer).
export interface ApplicableEntity {
  id?: string;      // The _id of the specific entity
  name?: string;    // A display name for the entity
  type: 'seller' | 'user' | 'prixer' | 'organization' | 'manufacturer';
  adjustmentMethod: 'absolute' | 'percentage';
  customValue?: number; // The specific value for this entity override
}
`,
    discountModel: `
interface Discount {
  _id?: ObjectId;
  name: string;
  description: string;
  active: boolean;
  adjustmentMethod: 'absolute' | 'percentage'; // How the value is applied
  defaultValue: number;  // The amount or percentage to adjust by
  
  // --- Targeting ---
  appliesToAllProducts: boolean;
  appliestoAllArts: boolean;
  applicableProducts?: [string, string?][]; // Array of [ProductId, VariantId?]
  applicableArts?: string[]; // Array of Art Ids

  // --- Overrides ---
  entityOverrides?: ApplicableEntity[]; // Specific adjustments for users/prixers
  
  // --- Scheduling ---
  dateRange?: {
    start: Date;
    end: Date;
  };
}
`,
    createDiscountBody: `
{
  "name": "Black Friday Sale",
  "description": "15% off on all T-Shirts for Black Friday.",
  "active": true,
  "adjustmentMethod": "percentage",
  "defaultValue": 15,
  "appliesToAllProducts": false,
  "appliestoAllArts": false,
  "applicableProducts": [
    ["60d0fe4f5311236168a109cc"] // ProductId for "T-Shirts"
  ],
  "dateRange": {
    "start": "2023-11-24T00:00:00.000Z",
    "end": "2023-11-24T23:59:59.000Z"
  }
}
`,
    successfulDiscountResponse: `
{
  "success": true,
  "message": "Discount created successfully.",
  "result": {
    "name": "Black Friday Sale",
    "description": "15% off on all T-Shirts for Black Friday.",
    "active": true,
    "adjustmentMethod": "percentage",
    "defaultValue": 15,
    "appliesToAllProducts": false,
    "appliestoAllArts": false,
    "applicableProducts": [
      ["60d0fe4f5311236168a109cc"]
    ],
    "dateRange": {
      "start": "2023-11-24T00:00:00.000Z",
      "end": "2023-11-24T23:59:59.000Z"
    },
    "_id": "655f4a5b2e3f4c6e8d1a0b2c"
  }
}
`,
    surchargeModel: `
interface Surcharge {
  _id?: ObjectId;
  name: string;
  description: string;
  active: boolean;
  adjustmentMethod: 'absolute' | 'percentage';
  defaultValue: number;
  
  // --- Targeting ---
  appliesToAllProducts: boolean;
  appliestoAllArts: boolean;
  applicableProducts?: string[]; // Array of Product Ids
  applicableArts?: string[];     // Array of Art Ids
  
  // --- Beneficiaries ---
  // Who receives the extra charge? (e.g., a specific prixer for a special material)
  recipients?: ApplicableEntity[];

  // --- Overrides ---
  entityOverrides?: ApplicableEntity[]; // Specific adjustments for users/prixers

  // --- Scheduling ---
  dateRange?: {
    start: Date;
    end: Date;
  };
}
`,
    createSurchargeBody: `
{
  "name": "Exclusive Art License",
  "description": "Additional $50 charge for exclusive art pieces.",
  "active": true,
  "adjustmentMethod": "absolute",
  "defaultValue": 50,
  "appliesToAllProducts": false,
  "appliestoAllArts": true,
  "applicableArts": [], // Empty means it applies to all arts if appliestoAllArts is true
  "recipients": [
    {
      "type": "prixer",
      "name": "The Artist",
      "customValue": 50,
      "adjustmentMethod": "absolute"
    }
  ]
}
`,
    successfulSurchargeResponse: `
{
  "success": true,
  "message": "Recargo creado con éxito.",
  "result": {
    "name": "Exclusive Art License",
    "description": "Additional $50 charge for exclusive art pieces.",
    "active": true,
    "adjustmentMethod": "absolute",
    "defaultValue": 50,
    "appliesToAllProducts": false,
    "appliestoAllArts": true,
    "applicableArts": [],
    "recipients": [
      {
        "type": "prixer",
        "name": "The Artist",
        "customValue": 50,
        "adjustmentMethod": "absolute"
      }
    ],
    "_id": "655f4b5d2e3f4c6e8d1a0b2d"
  }
}
`
};