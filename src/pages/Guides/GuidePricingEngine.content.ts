//--- File: src/pages/Guides/GuidePricingEngine.content.ts ---

// This file holds all the translatable content for the GuidePricingEngine page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Advanced Guide: The Pricing Engine",
        description: "This guide provides a detailed technical breakdown of how the final price for a product variant is calculated. The process is a multi-step pipeline that layers artist commissions, surcharges, and discounts on top of a base price. The core logic resides in the `getVariantPrice` function within `product/productServices.ts`.",
        keyConcept: "<strong>Key Concept:</strong> The price stored in a `Product.Variant` (`publicPrice` or `prixerPrice`) is the <strong>starting retail price</strong>, not the production cost. The system works backwards from this price to calculate the base cost before applying adjustments, ensuring the artist's commission is calculated correctly.",
        
        pipelineTitle: "The Price Calculation Pipeline",
        pipelineDesc: "The final price is determined by the following sequence of operations. This order is critical.",
        
        step1Title: "Step 1: Select Initial Retail Price",
        step1Desc: "The calculation begins by selecting the appropriate starting price from the `Product.Variant` document based on the user's role.",
        step1ListItem1: "If the user is a Prixer (`isPrixer: true`), the system uses `variant.prixerPrice`.",
        step1ListItem2: "Otherwise, it uses `variant.publicPrice`.",
        
        step2Title: "Step 2: Calculate Base Price via Art Commission",
        step2Desc1: "This is the most complex step. The system uses the artist's commission rate to reverse-calculate the \"base price\" (production cost + platform margin) from the retail price.",
        step2Desc2: "The logic inside `getVariantPrice` is as follows:",
        step2ListItem1: "A 10% platform fee is first removed from the retail price: `netPrice = retailPrice * 0.9`.",
        step2ListItem2: "The `Art` document is fetched. If a valid `comission` value exists, it's used. Otherwise, it defaults to a 10% commission.",
        step2ListItem3: "The final base price is calculated: `basePrice = netPrice / (1 - commissionRate / 100)`.",
        step2Alert: "This reverse calculation ensures that when the final commission is added back on top of the base price, the total matches the intended retail price before other adjustments.",
        
        step3Title: "Step 3: Apply Surcharges",
        step3Desc1: "Surcharges are fees added on top of the calculated `basePrice`. The system fetches all active surcharges and checks for applicability.",
        step3Desc2: "Applicability is determined by:",
        step3ListItem1: "The surcharge's `dateRange`.",
        step3ListItem2: "Whether it applies to all products (`appliesToAllProducts: true`).",
        step3ListItem3: "If it's listed in `applicableProducts` for the specific product/variant.",
        step3ListItem4: "User-specific `entityOverrides`.",
        step3Desc3: "The `adjustmentMethod` (`absolute` or `percentage`) determines how the `defaultValue` is applied to the base price.",
        step3Result: "The result of this step is the \"Original Price\".",
        
        step4Title: "Step 4: Apply Discounts",
        step4Desc1: "Discounts are subtracted from the \"Original Price\" (the price after surcharges).",
        step4AlertTitle: "Critical Order of Operations",
        step4AlertContent: "The system applies discounts in a specific order:<br />1. All <strong>percentage-based</strong> discounts are calculated and applied first.<br />2. Then, all <strong>absolute (flat-rate)</strong> discounts are subtracted from the result.",
        step4Desc2: "Applicability is checked using the same logic as surcharges (`dateRange`, `applicableProducts`, `entityOverrides`).",
        step4Result: "The result of this step is the \"Final Price\".",

        apiSectionTitle: "API Endpoint & Example",
        apiSectionDesc: "The entire pipeline is executed by a single API endpoint, which returns both the original price (after surcharges) and the final price (after discounts).",
        apiRequestLabel: "Request:",
        apiResponseLabel: "Response:"
    },
    // --- Business Content ---
    business: {
        title: "Business Workflow: Configuring Sales, Promotions, and Special Fees",
        description: "Our platform features a powerful and flexible pricing engine that allows administrators to dynamically adjust the final price a customer pays. This guide explains the components of this system and how they work together to create the final price.",
        
        formulaTitle: "The Pricing Formula",
        formulaDesc: "Think of the final price as being built in layers. The system always follows this specific order to ensure calculations are consistent and fair.",
        formulaChip1: "1. Base Price",
        formulaChip2: "2. Artist Commission",
        formulaChip3: "3. Surcharges (Fees)",
        formulaChip4: "4. Discounts (Promotions)",
        formulaResult: "Final Customer Price",

        componentsTitle: "Understanding the Components",
        component1Title: "Base Price & Artist Commission",
        component1Desc: "Every product has a starting retail price. The system uses this price and the artist's agreed-upon commission rate (which can be customized for specific art pieces) to determine the foundational cost.",
        component2Title: "Surcharges (Additional Fees)",
        component2Desc: "These are fees ADDED to the price. They are perfect for situations like special handling, rush orders, or fees for using specific materials. Surcharges can be a flat amount (e.g., +$5.00) or a percentage, and can be configured to apply only to specific products, on certain dates, or even for specific customers.",
        component3Title: "Discounts (Promotions)",
        component3Desc: "These are promotions SUBTRACTED from the price. This is how you create sales like '15% off all T-shirts' or a '$10 discount for VIP members'. Like surcharges, discounts can be a flat amount or a percentage and can be targeted to specific products, date ranges, or customers.",

        scenarioTitle: "Example Scenario: A Black Friday Sale",
        scenarioDesc: "Let's see how the system prices a framed print for a customer:",
        scenarioListItem1: "The product's starting retail price is <strong>$50.00</strong>.",
        scenarioListItem2: "The artist has a special 15% commission agreement for this piece.",
        scenarioListItem3: "The large frame requires a <strong>+$5.00</strong> handling surcharge.",
        scenarioListItem4: "A \"Black Friday\" promotion is active, offering a <strong>10% discount</strong> on all products.",
        scenarioAlertTitle: "Final Calculation:",
        scenarioAlertContent: "The system first adds the surcharge to the price, then applies the percentage discount to that new total. The artist's commission is calculated correctly based on the starting price. The customer sees a final, discounted price that accurately reflects all active rules."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Guía Avanzada: El Motor de Precios",
        description: "Esta guía proporciona un desglose técnico detallado de cómo se calcula el precio final para una variante de producto. El proceso es un flujo de múltiples pasos que aplica comisiones de artista, recargos y descuentos sobre un precio base. La lógica central reside en la función `getVariantPrice` dentro de `product/productServices.ts`.",
        keyConcept: "<strong>Concepto Clave:</strong> El precio almacenado en una `Product.Variant` (`publicPrice` o `prixerPrice`) es el <strong>precio de venta inicial</strong>, no el costo de producción. El sistema trabaja hacia atrás desde este precio para calcular el costo base antes de aplicar ajustes, asegurando que la comisión del artista se calcule correctamente.",
        
        pipelineTitle: "El Flujo de Cálculo de Precios",
        pipelineDesc: "El precio final se determina por la siguiente secuencia de operaciones. Este orden es crítico.",
        
        step1Title: "Paso 1: Seleccionar Precio de Venta Inicial",
        step1Desc: "El cálculo comienza seleccionando el precio de partida apropiado del documento `Product.Variant` basado en el rol del usuario.",
        step1ListItem1: "Si el usuario es un Prixer (`isPrixer: true`), el sistema utiliza `variant.prixerPrice`.",
        step1ListItem2: "De lo contrario, utiliza `variant.publicPrice`.",
        
        step2Title: "Paso 2: Calcular Precio Base a través de la Comisión de Arte",
        step2Desc1: "Este es el paso más complejo. El sistema utiliza la tasa de comisión del artista para calcular inversamente el \"precio base\" (costo de producción + margen de la plataforma) a partir del precio de venta.",
        step2Desc2: "La lógica dentro de `getVariantPrice` es la siguiente:",
        step2ListItem1: "Primero se elimina una tarifa de plataforma del 10% del precio de venta: `netPrice = retailPrice * 0.9`.",
        step2ListItem2: "Se obtiene el documento `Art`. Si existe un valor válido de `comission`, se utiliza. De lo contrario, se asume una comisión del 10%.",
        step2ListItem3: "Se calcula el precio base final: `basePrice = netPrice / (1 - commissionRate / 100)`.",
        step2Alert: "Este cálculo inverso asegura que cuando la comisión final se vuelve a sumar al precio base, el total coincide con el precio de venta previsto antes de otros ajustes.",
        
        step3Title: "Paso 3: Aplicar Recargos",
        step3Desc1: "Los recargos son tarifas que se añaden sobre el `precioBase` calculado. El sistema obtiene todos los recargos activos y comprueba su aplicabilidad.",
        step3Desc2: "La aplicabilidad se determina por:",
        step3ListItem1: "El `dateRange` del recargo.",
        step3ListItem2: "Si aplica a todos los productos (`appliesToAllProducts: true`).",
        step3ListItem3: "Si está listado en `applicableProducts` para el producto/variante específico.",
        step3ListItem4: "`entityOverrides` específicos del usuario.",
        step3Desc3: "El `adjustmentMethod` (`absolute` o `percentage`) determina cómo se aplica el `defaultValue` al precio base.",
        step3Result: "El resultado de este paso es el \"Precio Original\".",
        
        step4Title: "Paso 4: Aplicar Descuentos",
        step4Desc1: "Los descuentos se restan del \"Precio Original\" (el precio después de los recargos).",
        step4AlertTitle: "Orden Crítico de Operaciones",
        step4AlertContent: "El sistema aplica los descuentos en un orden específico:<br />1. Todos los descuentos <strong>basados en porcentaje</strong> se calculan y aplican primero.<br />2. Luego, todos los descuentos <strong>absolutos (de tarifa fija)</strong> se restan del resultado.",
        step4Desc2: "La aplicabilidad se verifica utilizando la misma lógica que los recargos (`dateRange`, `applicableProducts`, `entityOverrides`).",
        step4Result: "El resultado de este paso es el \"Precio Final\".",

        apiSectionTitle: "Endpoint de API y Ejemplo",
        apiSectionDesc: "Todo el flujo es ejecutado por un único endpoint de API, que devuelve tanto el precio original (después de recargos) como el precio final (después de descuentos).",
        apiRequestLabel: "Solicitud:",
        apiResponseLabel: "Respuesta:"
    },
    // --- Business Content ---
    business: {
        title: "Flujo de Negocio: Configuración de Ventas, Promociones y Tarifas Especiales",
        description: "Nuestra plataforma cuenta con un motor de precios potente y flexible que permite a los administradores ajustar dinámicamente el precio final que paga un cliente. Esta guía explica los componentes de este sistema y cómo trabajan juntos para crear el precio final.",
        
        formulaTitle: "La Fórmula de Precios",
        formulaDesc: "Piense en el precio final como si se construyera en capas. El sistema siempre sigue este orden específico para garantizar que los cálculos sean consistentes y justos.",
        formulaChip1: "1. Precio Base",
        formulaChip2: "2. Comisión de Artista",
        formulaChip3: "3. Recargos (Tarifas)",
        formulaChip4: "4. Descuentos (Promociones)",
        formulaResult: "Precio Final para el Cliente",

        componentsTitle: "Entendiendo los Componentes",
        component1Title: "Precio Base y Comisión de Artista",
        component1Desc: "Cada producto tiene un precio de venta inicial. El sistema utiliza este precio y la tasa de comisión acordada con el artista (que puede personalizarse para obras de arte específicas) para determinar el costo fundamental.",
        component2Title: "Recargos (Tarifas Adicionales)",
        component2Desc: "Estas son tarifas que se AÑADEN al precio. Son perfectas para situaciones como manejo especial, pedidos urgentes o tarifas por usar materiales específicos. Los recargos pueden ser una cantidad fija (p. ej., +$5.00) o un porcentaje, y pueden configurarse para aplicarse solo a productos específicos, en ciertas fechas o incluso para clientes específicos.",
        component3Title: "Descuentos (Promociones)",
        component3Desc: "Estas son promociones que se RESTAN del precio. Así es como se crean ofertas como '15% de descuento en todas las camisetas' o un 'descuento de $10 para miembros VIP'. Al igual que los recargos, los descuentos pueden ser una cantidad fija o un porcentaje y pueden dirigirse a productos, rangos de fechas o clientes específicos.",

        scenarioTitle: "Escenario de Ejemplo: Una Venta de Black Friday",
        scenarioDesc: "Veamos cómo el sistema calcula el precio de una impresión enmarcada para un cliente:",
        scenarioListItem1: "El precio de venta inicial del producto es de <strong>$50.00</strong>.",
        scenarioListItem2: "El artista tiene un acuerdo de comisión especial del 15% para esta pieza.",
        scenarioListItem3: "El marco grande requiere un recargo de manejo de <strong>+$5.00</strong>.",
        scenarioListItem4: "Hay una promoción de \"Black Friday\" activa, que ofrece un <strong>descuento del 10%</strong> en todos los productos.",
        scenarioAlertTitle: "Cálculo Final:",
        scenarioAlertContent: "El sistema primero suma el recargo al precio, luego aplica el descuento porcentual a ese nuevo total. La comisión del artista se calcula correctamente basándose en el precio inicial. El cliente ve un precio final con descuento que refleja con precisión todas las reglas activas."
    }
};

export const content = { en, es };

export const codeBlocks = {
    productVariantExample: `
// From a 'Product' document in the 'products' collection
"variants": [
  {
    "_id": "variant_123",
    "name": "Medium",
    "attributes": [{ "name": "Medida", "value": "40x60cm" }],
    // Price before any adjustments. This is what the customer pays BEFORE discounts/surcharges.
    "publicPrice": "50.00", 
    "prixerPrice": "45.00" 
  }
]
`,
    artExample: `
// From an 'Art' document in the 'arts' collection
{
  "_id": "art_abc",
  "artId": "PP-001",
  "title": "Sunset Over Avila",
  "prixerUsername": "pablopicasso",
  // This art has a special 15% commission rate.
  // If null or invalid, the system defaults to 10%.
  "comission": 15 
}
`,
    surchargeExample: `
// From a 'Surcharge' document in the 'surcharges' collection
{
  "_id": "surcharge_xyz",
  "name": "Large Format Handling Fee",
  "active": true,
  "adjustmentMethod": "absolute", // Can be 'absolute' or 'percentage'
  "defaultValue": 5.00, // A flat $5.00 fee
  "appliesToAllProducts": false,
  "applicableProducts": [
    ["product_object_id", "variant_123"] // Applies ONLY to this specific variant
  ]
}
`,
    discountExample: `
// From a 'Discount' document in the 'discounts' collection
{
  "_id": "discount_789",
  "name": "Black Friday Sale",
  "active": true,
  "adjustmentMethod": "percentage",
  "defaultValue": 10, // A 10% discount
  "appliesToAllProducts": true, // Applies to ALL products
  "dateRange": {
    "start": "2023-11-20T00:00:00.000Z",
    "end": "2023-11-27T23:59:59.000Z"
  }
}
`,
    getVariantPriceRequest: `
// This endpoint powers the price display on product pages.
GET /product/getVariantPrice?productId=product_object_id&variantId=variant_123&artId=art_abc

// The backend identifies the logged-in user (if any) via their session cookie
// to check for user-specific overrides and determine if they are a Prixer.
`,
    getVariantPriceResponse: `
{
  "success": true,
  "message": "Precios calculado y original encontrados",
  "result": [
    52.17, // Original Price (Base + Art Commission + Surcharges)
    46.95  // Final Price (Original Price - Discounts)
  ]
}
`,
};