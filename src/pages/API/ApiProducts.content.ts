const en = {
    // --- Dev Content ---
    dev: {
        title: "API Reference: Products",
        description: "The Products API provides endpoints for managing the product catalog. This includes creating products, defining their variants and attributes, managing prices, and fetching product data for display in the storefront.",
        authNote: "<strong>Authentication & Headers:</strong> All endpoints requiring permissions are protected and expect an `adminToken` cookie to be sent with the request. `POST` and `PUT` requests must include the `Content-Type: application/json` header.",

        crudSectionTitle: "Product Management (CRUD)",
        createTitle: "Create Product",
        createDesc: "Creates a new product with its variants and attributes.",
        createBodyDesc: "A `Product` object. Required fields: `name`, `description`, `category`.",
        createSuccessDesc: "Returns the newly created `Product` object, including its generated `_id`.",

        readAdminTitle: "Read Product by ID (Admin)",
        readAdminDesc: "Retrieves a single product by its ID, including inactive products. Returns prices with applicable discounts and surcharges calculated.",
        readAdminSuccessDesc: "Returns the full `Product` object.",

        readPublicTitle: "Read Active Product by ID (Public)",
        readPublicDesc: "Retrieves a single active product by its ID. This endpoint is public, does not require authentication, and is intended for the storefront.",

        readAllAdminTitle: "Read All Products (Admin)",
        readAllAdminDesc: "Retrieves a list of all products, including inactive ones. Prices include calculated discounts and surcharges.",
        readAllAdminSuccessDesc: "Returns an array of `Product` objects.",

        readAllPublicTitle: "Read All Active Products (Public)",
        readAllPublicDesc: "Retrieves a list of all active products for public display.",

        updateTitle: "Update Product",
        updateDesc: "Updates the details of a specific product. The request body should contain a partial `Product` object with only the fields to be updated.",

        updateManyTitle: "Update Many Products",
        updateManyDesc: "Performs a bulk update on multiple products and their variants. This endpoint can update parent product fields (like `name`, `cost`) and also update existing or create new variants within those products. Ideal for data loading or large-scale edits from a CSV.",
        updateManyBodyDesc: "An array of partial `Product` objects. Each object must have an `_id`.",
        updateManySuccessDesc: "Returns an array of result objects, one for each operation performed.",

        deleteTitle: "Delete Product",
        deleteDesc: "Permanently deletes a product and all its associated variants.",

        variantSectionTitle: "Variant & Price Management",
        getVariantPriceTitle: "Get Variant Price",
        getVariantPriceDesc: "Calculates the final price for a single product variant, applying all relevant discounts and surcharges. This is a public endpoint used to display the correct price in the cart.",
        getVariantPriceSuccessDesc: "Returns an array with two numbers: `[originalPrice, finalPrice]`.",

        getAllVariantPricesTitle: "Get All Variant Prices for Product",
        getAllVariantPricesDesc: "Calculates and returns the final prices for all variants of a given product. Useful for updating the UI when a user selects different product options.",
        getAllVariantPricesSuccessDesc: "Returns an object with a `result` property containing an array of `{variantId, originalPrice, finalPrice}` objects.",

        deleteVariantTitle: "Delete Variant",
        deleteVariantDesc: "Deletes a single variant from a product.",

        otherSectionTitle: "Other Product Endpoints",
        uniqueLinesTitle: "Get Unique Production Lines",
        uniqueLinesDesc: "Returns an array of unique strings used in the `productionLines` field across all products. Useful for populating filter dropdowns in the admin panel.",

        bestSellersTitle: "Get Best Sellers",
        bestSellersDesc: "Returns a list of the top 10 best-selling products based on historical order data. This endpoint is public.",

        labels: {
            permissionRequired: "Permission Required:",
            reqBody: "Request Body:",
            success201: "Success Response (201):",
            success200: "Success Response (200):",
            errorResponses: "Error Responses:",
            error400: "<strong>400 Bad Request:</strong> Missing required fields.",
            error403: "<strong>403 Forbidden:</strong> The authenticated admin does not have the required permission.",
            urlParams: "URL Parameters:",
            paramId: "<code>id</code> (string, required): The MongoDB ObjectId of the product.",
            queryParams: "Query Parameters:",
            querySort: "<code>sort</code> (string, optional): Sort order. Options: `A-Z` (default), `Z-A`, `lowerPrice`, or `maxPrice`.",
            queryProductId: "<code>productId</code> (string, required)",
            queryVariantId: "<code>variantId</code> (string, required)",
            queryArtId: "<code>artId</code> (string, optional): For calculating art-specific commissions, which can affect the final price."
        }
    },
    // --- Business Content ---
    business: {
        title: "Module Guide: Product Catalog",
        description: "The Product Catalog is the heart of the e-commerce platform. This module allows administrators to define, organize, and manage all the physical items that can be sold.",
        variantConcept: "<strong>Key Concept: Products vs. Variants.</strong> A \"Product\" is a general template (e.g., \"Classic T-Shirt\"), while a \"Variant\" is a specific, purchasable version of that product (e.g., \"Small, Black T-Shirt\"). All pricing is set at the Variant level.",

        featuresTitle: "Key Features & Operations",
        feature1Title: "Creating New Products",
        feature1Desc: "Admins can add new products to the catalog, providing essential details like name, description, category, and product images. Each new product serves as a base for its different versions.",
        feature2Title: "Managing Variants",
        feature2Desc: "For each product, you can create multiple variants. This is where you define attributes like size, color, or material. Each variant has its own unique price, allowing for flexible pricing strategies.",
        feature3Title: "Editing Product Details",
        feature3Desc: "All product information, from the main description to the price of a single variant, can be updated at any time through the admin panel.",
        feature4Title: "Controlling Visibility",
        feature4Desc: "Products can be activated or deactivated. An inactive product is hidden from the public storefront but remains in the system, which is useful for seasonal items or temporarily out-of-stock products.",
        feature5Title: "Dynamic Price Calculation",
        feature5Desc: "The system automatically applies any active discounts or surcharges to a variant's price when a customer views it, ensuring the price shown is always accurate.",
        feature6Title: "Identifying Best Sellers",
        feature6Desc: "The platform automatically tracks and identifies the top-selling products, providing valuable data for marketing and inventory decisions.",

        bulkOpsTitle: "Bulk Operations",
        bulkOpsDesc: "For large-scale changes, such as a supplier-wide price increase, the system supports updating many products at once. This is a powerful feature for efficient catalog management, often used when importing data from a spreadsheet (CSV)."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Referencia de API: Productos",
        description: "La API de Productos proporciona endpoints para gestionar el catálogo de productos. Esto incluye la creación de productos, la definición de sus variantes y atributos, la gestión de precios y la obtención de datos de productos para su visualización en la tienda.",
        authNote: "<strong>Autenticación y Cabeceras:</strong> Todos los endpoints que requieren permisos están protegidos y esperan que se envíe una cookie `adminToken` con la solicitud. Las solicitudes `POST` y `PUT` deben incluir la cabecera `Content-Type: application/json`.",

        crudSectionTitle: "Gestión de Productos (CRUD)",
        createTitle: "Crear Producto",
        createDesc: "Crea un nuevo producto con sus variantes y atributos.",
        createBodyDesc: "Un objeto `Product`. Campos requeridos: `name`, `description`, `category`.",
        createSuccessDesc: "Devuelve el objeto `Product` recién creado, incluyendo su `_id` generado.",

        readAdminTitle: "Leer Producto por ID (Admin)",
        readAdminDesc: "Recupera un único producto por su ID, incluyendo productos inactivos. Devuelve los precios con los descuentos y recargos aplicables ya calculados.",
        readAdminSuccessDesc: "Devuelve el objeto `Product` completo.",

        readPublicTitle: "Leer Producto Activo por ID (Público)",
        readPublicDesc: "Recupera un único producto activo por su ID. Este endpoint es público, no requiere autenticación y está destinado a la tienda.",

        readAllAdminTitle: "Leer Todos los Productos (Admin)",
        readAllAdminDesc: "Recupera una lista de todos los productos, incluyendo los inactivos. Los precios incluyen los descuentos y recargos calculados.",
        readAllAdminSuccessDesc: "Devuelve un array de objetos `Product`.",

        readAllPublicTitle: "Leer Todos los Productos Activos (Público)",
        readAllPublicDesc: "Recupera una lista de todos los productos activos para su visualización pública.",

        updateTitle: "Actualizar Producto",
        updateDesc: "Actualiza los detalles de un producto específico. El cuerpo de la solicitud debe contener un objeto `Product` parcial con solo los campos a actualizar.",

        updateManyTitle: "Actualizar Múltiples Productos",
        updateManyDesc: "Realiza una actualización masiva en múltiples productos y sus variantes. Este endpoint puede actualizar campos del producto principal (como `name`, `cost`) y también actualizar variantes existentes o crear nuevas dentro de esos productos. Ideal para la carga de datos o ediciones a gran escala desde un CSV.",
        updateManyBodyDesc: "Un array de objetos `Product` parciales. Cada objeto debe tener un `_id`.",
        updateManySuccessDesc: "Devuelve un array de objetos de resultado, uno por cada operación realizada.",

        deleteTitle: "Eliminar Producto",
        deleteDesc: "Elimina permanentemente un producto y todas sus variantes asociadas.",

        variantSectionTitle: "Gestión de Variantes y Precios",
        getVariantPriceTitle: "Obtener Precio de Variante",
        getVariantPriceDesc: "Calcula el precio final para una única variante de producto, aplicando todos los descuentos y recargos relevantes. Este es un endpoint público utilizado para mostrar el precio correcto en el carrito.",
        getVariantPriceSuccessDesc: "Devuelve un array con dos números: `[precioOriginal, precioFinal]`.",

        getAllVariantPricesTitle: "Obtener Todos los Precios de Variantes de un Producto",
        getAllVariantPricesDesc: "Calcula y devuelve los precios finales para todas las variantes de un producto dado. Útil para actualizar la interfaz de usuario cuando un usuario selecciona diferentes opciones de producto.",
        getAllVariantPricesSuccessDesc: "Devuelve un objeto con una propiedad `result` que contiene un array de objetos `{variantId, originalPrice, finalPrice}`.",

        deleteVariantTitle: "Eliminar Variante",
        deleteVariantDesc: "Elimina una única variante de un producto.",

        otherSectionTitle: "Otros Endpoints de Productos",
        uniqueLinesTitle: "Obtener Líneas de Producción Únicas",
        uniqueLinesDesc: "Devuelve un array de cadenas de texto únicas utilizadas en el campo `productionLines` en todos los productos. Útil para poblar menús desplegables de filtro en el panel de administración.",

        bestSellersTitle: "Obtener Más Vendidos",
        bestSellersDesc: "Devuelve una lista de los 10 productos más vendidos basada en datos históricos de pedidos. Este endpoint es público.",

        labels: {
            permissionRequired: "Permiso Requerido:",
            reqBody: "Cuerpo de la Solicitud:",
            success201: "Respuesta Exitosa (201):",
            success200: "Respuesta Exitosa (200):",
            errorResponses: "Respuestas de Error:",
            error400: "<strong>400 Solicitud Incorrecta:</strong> Faltan campos requeridos.",
            error403: "<strong>403 Prohibido:</strong> El administrador autenticado no tiene el permiso requerido.",
            urlParams: "Parámetros de URL:",
            paramId: "<code>id</code> (string, requerido): El ObjectId de MongoDB del producto.",
            queryParams: "Parámetros de Consulta:",
            querySort: "<code>sort</code> (string, opcional): Orden de clasificación. Opciones: `A-Z` (por defecto), `Z-A`, `lowerPrice`, o `maxPrice`.",
            queryProductId: "<code>productId</code> (string, requerido)",
            queryVariantId: "<code>variantId</code> (string, requerido)",
            queryArtId: "<code>artId</code> (string, opcional): Para calcular comisiones específicas del arte, que pueden afectar el precio final."
        }
    },
    // --- Business Content ---
    business: {
        title: "Guía del Módulo: Catálogo de Productos",
        description: "El Catálogo de Productos es el corazón de la plataforma de comercio electrónico. Este módulo permite a los administradores definir, organizar y gestionar todos los artículos físicos que se pueden vender.",
        variantConcept: "<strong>Concepto Clave: Productos vs. Variantes.</strong> Un \"Producto\" es una plantilla general (p. ej., \"Camiseta Clásica\"), mientras que una \"Variante\" es una versión específica y comprable de ese producto (p. ej., \"Camiseta Negra, Talla S\"). Todos los precios se establecen a nivel de Variante.",

        featuresTitle: "Características y Operaciones Clave",
        feature1Title: "Creación de Nuevos Productos",
        feature1Desc: "Los administradores pueden agregar nuevos productos al catálogo, proporcionando detalles esenciales como nombre, descripción, categoría e imágenes del producto. Cada nuevo producto sirve como base para sus diferentes versiones.",
        feature2Title: "Gestión de Variantes",
        feature2Desc: "Para cada producto, puedes crear múltiples variantes. Aquí es donde defines atributos como tamaño, color o material. Cada variante tiene su propio precio único, lo que permite estrategias de precios flexibles.",
        feature3Title: "Edición de Detalles del Producto",
        feature3Desc: "Toda la información del producto, desde la descripción principal hasta el precio de una sola variante, se puede actualizar en cualquier momento a través del panel de administración.",
        feature4Title: "Control de Visibilidad",
        feature4Desc: "Los productos pueden ser activados o desactivados. Un producto inactivo está oculto en la tienda pública pero permanece en el sistema, lo cual es útil para artículos de temporada o productos temporalmente agotados.",
        feature5Title: "Cálculo Dinámico de Precios",
        feature5Desc: "El sistema aplica automáticamente cualquier descuento o recargo activo al precio de una variante cuando un cliente la ve, asegurando que el precio mostrado siempre sea preciso.",
        feature6Title: "Identificación de los Más Vendidos",
        feature6Desc: "La plataforma rastrea e identifica automáticamente los productos más vendidos, proporcionando datos valiosos para decisiones de marketing e inventario.",

        bulkOpsTitle: "Operaciones Masivas",
        bulkOpsDesc: "Para cambios a gran escala, como un aumento de precios de todo un proveedor, el sistema admite la actualización de muchos productos a la vez. Esta es una característica poderosa para una gestión eficiente del catálogo, a menudo utilizada al importar datos desde una hoja de cálculo (CSV)."
    }
};

export const content = { en, es };

export const codeBlocks = {
    createProduct: `
{
  "name": "Classic T-Shirt",
  "description": "A high-quality cotton t-shirt.",
  "category": "Apparel",
  "productionTime": "3-5 business days",
  "active": true,
  "sources": {
    "images": [{ "url": "https://path/to/image.jpg" }]
  },
  "mockUp": "https://path/to/mockup.png",
  "variants": [
    {
      "_id": "60d0fe4f5311236168a109df",
      "name": "Small - Black",
      "attributes": [
        { "name": "Size", "value": "S" },
        { "name": "Color", "value": "Black" }
      ],
      "publicPrice": "25.00",
      "prixerPrice": "15.00"
    }
  ],
  "productionLines": ["Printing", "Apparel"]
}
`,
    getVariantPriceSuccess: `
{
  "success": true,
  "message": "Precios calculado y original encontrados",
  "result": [
    27.50, // Original price with surcharges
    24.75  // Final price after discounts
  ]
}
`,
    updateManyProducts: `
[
  {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "Premium Quality T-Shirt",
    "cost": "8.50",
    "variants": [
      {
        "_id": "60d0fe4f5311236168a109df",
        "publicPrice": "28.00"
      }
    ]
  },
  {
    "_id": "60d0fe4f5311236168a109cb",
    "productionTime": "5-7 business days"
  }
]
`,
    updateManySuccess: `
{
  "success": true,
  "message": "Proceso de actualización masiva completado.",
  "result": [
    {
      "productId": "60d0fe4f5311236168a109ca",
      "variantId": "60d0fe4f5311236168a109df",
      "success": true,
      "message": "Variante 'Small - Black' actualizada.",
      "productName": "Classic T-Shirt",
      "variantName": "Small - Black"
    }
  ]
}
`,
    errorResponse: `
{
  "success": false,
  "message": "Faltan campos requeridos: name, description o category."
}
`,
    deleteVariant: `
{
  "product": "60d0fe4f5311236168a109ca",
  "variant": "60d0fe4f5311236168a109df"
}
`
};