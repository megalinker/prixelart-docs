export const content = {
    en: {
        title: "Database Schema: `products` Collection",
        description: "The `products` collection defines all the physical items that can be sold on Prixelart. Each document represents a base product (e.g., \"T-Shirt\", \"Canvas Print\"), which in turn contains an array of specific variations (e.g., \"Black, Medium\" or \"16x20 inches\").",
        keyConceptAlert: "<strong>Key Concept: Variants.</strong> A `Product` is a template. A `Variant` is the actual purchasable item with a specific set of attributes (like size and color) and its own price. All pricing and inventory logic should be handled at the variant level.",
        dynamicPricingAlert: "<strong>Crucial Concept: Dynamic Pricing.</strong> The prices stored in a variant (`publicPrice`, `prixerPrice`) are <strong>base prices</strong>. The final sale price is calculated dynamically by the API at runtime. The `getVariantPrice` and `getAllVariantPricesForProduct` services apply active surcharges first, and then apply active discounts. This final calculated price is what should be displayed to the user and used in orders.",
        exampleDocTitle: "Example Product Document",
        exampleDocDesc: "Below is an example of a complete product document. Note the `variants` array containing the specific, purchasable options for this t-shirt.",
        mainSchemaTitle: "Main Product Schema Fields",
        dataTypeAlert: "<strong>Note on Data Types:</strong> Price-related fields (`cost`, `publicPrice`, `prixerPrice`) are stored as `String` to avoid floating-point precision issues. Backend services parse these into numbers for calculations.",
        variantSchemaTitle: "Embedded `variants` Sub-document Schema",
        variantSchemaDesc: "Each object in the `variants` array represents a unique, purchasable version of the parent product.",
        
        tableHeaderField: "Field Name",
        tableHeaderType: "Type",
        tableHeaderRequired: "Required",
        tableHeaderDesc: "Description",
    
        mainTableRows: [
            { name: "_id", type: "ObjectId", required: "Yes", desc: "Unique MongoDB identifier for the product." },
            { name: "name", type: "String", required: "Yes", desc: "The public-facing name of the product." },
            { name: "description", type: "String", required: "Yes", desc: "A detailed description of the product." },
            { name: "category", type: "String", required: "Yes", desc: "The product category (e.g., \"Moda\", \"Hogar\", \"Decoración\")." },
            { name: "active", type: "Boolean", required: "Yes", desc: "Primary flag to control if the product is visible and purchasable on the storefront." },
            { name: "bestSeller", type: "Boolean", required: "Yes", desc: "Flag to manually mark a product as a \"best seller\" for frontend UIs." },
            { name: "autoCertified", type: "Boolean", required: "Yes", desc: "Indicates if an art certificate should be automatically generated for this product type upon purchase." },
            { name: "hasSpecialVar", type: "Boolean", required: "Yes", desc: "Legacy or special-purpose flag. Consult with backend team before using." },
            { name: "productionTime", type: "String", required: "Optional", desc: "An estimated production time for the item (e.g., \"3-5 business days\")." },
            { name: "cost", type: "String", required: "Optional", desc: "The internal manufacturing cost of the product base. Used for profit calculations." },
            { name: "mockUp", type: "String", required: "Yes", desc: "URL to a primary mockup image where customer art can be overlaid." },
            { name: "thumbUrl", type: "String", required: "Optional", desc: "URL to a thumbnail image, typically used for product listing pages." },
            { name: "sources", type: "Object", required: "Yes", desc: "Contains media for the product. `images` is an array of objects with a `url` key. `video` is an optional string URL." },
            { name: "productionLines", type: "Array of Strings", required: "Optional", desc: "Tags identifying the production departments or workflows involved (e.g., \"Printing\", \"Apparel\")." },
            { name: "variants", type: "Array of Objects", required: "Yes", desc: "An array of embedded documents, each representing a specific variant of the product. A product must have at least one variant to be purchasable. See details below." }
        ],
    
        variantTableRows: [
            { name: "_id", type: "String", desc: "A unique identifier string for the variant, typically a generated ObjectId string." },
            { name: "name", type: "String", desc: "A descriptive name for the variant, often a combination of its attributes (e.g., \"Black / Medium\")." },
            { name: "attributes", type: "Array of Objects", desc: "An array of key-value pairs defining the variant's characteristics. Each object has `name` and `value` string properties (e.g., `[{\"name\": \"Color\", \"value\": \"Black\"}]`)." },
            { name: "publicPrice", type: "String", desc: "The <strong>base price</strong> for regular customers. The final price is calculated dynamically. See note on Dynamic Pricing above." },
            { name: "prixerPrice", type: "String", desc: "A potentially discounted <strong>base price</strong> for users with the \"Prixer\" role. The final price is calculated dynamically." },
            { name: "variantImage", type: "String", desc: "Optional URL to an image specific to this variant (e.g., showing the product in a specific color)." },
            { name: "discountId", type: "Array of Strings", desc: "An array of `ObjectId` strings that reference documents in the `discounts` collection. These are potential discounts; the service logic determines if they are active and applicable." },
            { name: "surchargeId", type: "Array of Strings", desc: "An array of `ObjectId` strings that reference documents in the `surcharges` collection. These are potential surcharges; the service logic determines if they are active and applicable." }
        ]
    },
    es: {
        title: "Esquema de Base de Datos: Colección `products`",
        description: "La colección `products` define todos los artículos físicos que se pueden vender en Prixelart. Cada documento representa un producto base (p. ej., \"Camiseta\", \"Lienzo Impreso\"), que a su vez contiene un array de variaciones específicas (p. ej., \"Negro, Mediano\" o \"40x60 cm\").",
        keyConceptAlert: "<strong>Concepto Clave: Variantes.</strong> Un `Producto` es una plantilla. Una `Variante` es el artículo comprable real con un conjunto específico de atributos (como talla y color) y su propio precio. Toda la lógica de precios e inventario debe manejarse a nivel de variante.",
        dynamicPricingAlert: "<strong>Concepto Crucial: Precios Dinámicos.</strong> Los precios almacenados en una variante (`publicPrice`, `prixerPrice`) son <strong>precios base</strong>. El precio de venta final es calculado dinámicamente por la API en tiempo de ejecución. Los servicios `getVariantPrice` y `getAllVariantPricesForProduct` aplican primero los recargos activos y luego aplican los descuentos activos. Este precio final calculado es el que debe mostrarse al usuario y usarse en los pedidos.",
        exampleDocTitle: "Documento de Producto de Ejemplo",
        exampleDocDesc: "A continuación se muestra un ejemplo de un documento de producto completo. Nótese el array `variants` que contiene las opciones específicas y comprables para esta camiseta.",
        mainSchemaTitle: "Campos del Esquema Principal de Producto",
        dataTypeAlert: "<strong>Nota sobre Tipos de Datos:</strong> Los campos relacionados con precios (`cost`, `publicPrice`, `prixerPrice`) se almacenan como `String` para evitar problemas de precisión con puntos flotantes. Los servicios del backend los convierten a números para los cálculos.",
        variantSchemaTitle: "Esquema del Sub-documento Embebido `variants`",
        variantSchemaDesc: "Cada objeto en el array `variants` representa una versión única y comprable del producto padre.",
        
        tableHeaderField: "Nombre del Campo",
        tableHeaderType: "Tipo",
        tableHeaderRequired: "Requerido",
        tableHeaderDesc: "Descripción",
    
        mainTableRows: [
            { name: "_id", type: "ObjectId", required: "Sí", desc: "Identificador único de MongoDB para el producto." },
            { name: "name", type: "String", required: "Sí", desc: "El nombre público del producto." },
            { name: "description", type: "String", required: "Sí", desc: "Una descripción detallada del producto." },
            { name: "category", type: "String", required: "Sí", desc: "La categoría del producto (p. ej., \"Moda\", \"Hogar\", \"Decoración\")." },
            { name: "active", type: "Boolean", required: "Sí", desc: "Bandera principal para controlar si el producto es visible y comprable en la tienda." },
            { name: "bestSeller", type: "Boolean", required: "Sí", desc: "Bandera para marcar manualmente un producto como \"más vendido\" para las interfaces de usuario." },
            { name: "autoCertified", type: "Boolean", required: "Sí", desc: "Indica si se debe generar automáticamente un certificado de arte para este tipo de producto al comprarlo." },
            { name: "hasSpecialVar", type: "Boolean", required: "Sí", desc: "Bandera de propósito especial o heredada. Consultar con el equipo de backend antes de usar." },
            { name: "productionTime", type: "String", required: "Opcional", desc: "Un tiempo de producción estimado para el artículo (p. ej., \"3-5 días hábiles\")." },
            { name: "cost", type: "String", required: "Opcional", desc: "El costo interno de fabricación de la base del producto. Se utiliza para cálculos de ganancias." },
            { name: "mockUp", type: "String", required: "Sí", desc: "URL a una imagen de maqueta principal donde se puede superponer el arte del cliente." },
            { name: "thumbUrl", type: "String", required: "Opcional", desc: "URL a una imagen en miniatura, típicamente usada para las páginas de listado de productos." },
            { name: "sources", type: "Object", required: "Sí", desc: "Contiene los medios para el producto. `images` es un array de objetos con una clave `url`. `video` es una URL de string opcional." },
            { name: "productionLines", type: "Array of Strings", required: "Opcional", desc: "Etiquetas que identifican los departamentos o flujos de trabajo de producción involucrados (p. ej., \"Impresión\", \"Textil\")." },
            { name: "variants", type: "Array of Objects", required: "Sí", desc: "Un array de documentos embebidos, cada uno representando una variante específica del producto. Un producto debe tener al menos una variante para ser comprable. Ver detalles a continuación." }
        ],
    
        variantTableRows: [
            { name: "_id", type: "String", desc: "Una cadena de identificador único para la variante, típicamente una cadena de ObjectId generada." },
            { name: "name", type: "String", desc: "Un nombre descriptivo para la variante, a menudo una combinación de sus atributos (p. ej., \"Negro / Mediano\")." },
            { name: "attributes", type: "Array of Objects", desc: "Un array de pares clave-valor que definen las características de la variante. Cada objeto tiene propiedades de string `name` y `value` (p. ej., `[{\"name\": \"Color\", \"value\": \"Black\"}]`)." },
            { name: "publicPrice", type: "String", desc: "El <strong>precio base</strong> para clientes regulares. El precio final se calcula dinámicamente. Ver nota sobre Precios Dinámicos arriba." },
            { name: "prixerPrice", type: "String", desc: "Un <strong>precio base</strong> potencialmente con descuento para usuarios con el rol \"Prixer\". El precio final se calcula dinámicamente." },
            { name: "variantImage", type: "String", desc: "URL opcional a una imagen específica de esta variante (p. ej., mostrando el producto en un color específico)." },
            { name: "discountId", type: "Array of Strings", desc: "Un array de cadenas `ObjectId` que hacen referencia a documentos en la colección `discounts`. Estos son descuentos potenciales; la lógica del servicio determina si están activos y son aplicables." },
            { name: "surchargeId", type: "Array of Strings", desc: "Un array de cadenas `ObjectId` que hacen referencia a documentos en la colección `surcharges`. Estos son recargos potenciales; la lógica del servicio determina si están activos y son aplicables." }
        ]
    }
};

export const codeBlocks = {
    productSchemaExample: `
{
  "_id": ObjectId("6413349c2657ac0012046477"),
  "name": "Classic T-Shirt",
  "description": "A high-quality 100% cotton t-shirt, perfect for showcasing your art.",
  "category": "Moda",
  "active": true,
  "bestSeller": false,
  "autoCertified": false,
  "hasSpecialVar": false,
  "productionTime": "3-5 business days",
  "cost": "7.50",
  "mockUp": "https://path.to/tshirt_mockup.png",
  "thumbUrl": "https://path.to/tshirt_thumb.png",
  "sources": {
    "images": [
      { "url": "https://path.to/image1.jpg" },
      { "url": "https://path.to/image2.jpg" }
    ],
    "video": null
  },
  "productionLines": ["Printing", "Apparel"],
  "variants": [
    {
      "_id": "variant_id_string_1",
      "name": "Black / Medium",
      "variantImage": "https://path.to/black_medium_variant.jpg",
      "attributes": [
        { "name": "Color", "value": "Black" },
        { "name": "Talla", "value": "M" }
      ],
      "publicPrice": "25.00",
      "prixerPrice": "15.00",
      "discountId": ["discount_id_string"],
      "surchargeId": []
    },
    {
      "_id": "variant_id_string_2",
      "name": "White / Large",
      // ... more variants
    }
  ]
}
`
};