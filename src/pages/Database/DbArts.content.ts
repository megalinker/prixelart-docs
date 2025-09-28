const en = {
    title: "Database Schema: `arts` Collection",
    description: "The `arts` collection stores all the metadata for every piece of artwork uploaded to the platform. Each document represents a single creative work and links it to the artist (Prixer) who created it.",
    keyConcept: "<strong>Key Concept:</strong> An `Art` document is distinct from a `Product`. An `Art` is the creative work itself, while a `Product` is the physical item (like a t-shirt or canvas) onto which the art is printed.",
    
    exampleTitle: "Example Art Document",
    exampleDesc: "Below is an example of a typical document found in the `arts` collection.",
    
    fieldsTitle: "Main Art Schema Fields",
    nestedTitle: "Nested Object Schemas",

    labels: {
        fieldName: "Field Name",
        type: "Type",
        description: "Description",
    },

    fields: {
        _id: "Unique MongoDB identifier for the art document.",
        artId: "A unique, human-readable ID (e.g., from `nanoid`) for the artwork.",
        title: "The title of the artwork.",
        description: "A detailed description of the artwork.",
        prixerUsername: "The username of the artist (Prixer). This is the primary user-facing identifier.",
        userId: "The stable `ObjectId` of the artist from the `users` collection. Used for database joins.",
        owner: "Legacy or alternative field for `prixerUsername`. It is recommended to rely on `prixerUsername`.",
        category: "The primary category of the art (e.g., \"Playas\", \"Abstracto\").",
        tags: "An array of keywords for search and discovery.",
        artLocation: "The URL of the master, high-resolution (processed) image file stored in DigitalOcean Spaces.",
        imageUrl: "Often a duplicate of `artLocation`, representing the main image URL.",
        thumbUrls: "URLs to various pre-generated thumbnail sizes of the artwork for performance.",
        thumbnailUrl: "A generic thumbnail URL, potentially a legacy field.",
        publicId: "An identifier from a legacy image hosting service (e.g., Cloudinary).",
        originalPhoto: "Group of fields (`...Width`, `...Height`, `...Iso`, `...Ppi`) storing EXIF metadata from the original uploaded image.",
        artType: "The type of art, e.g., \"Foto\", \"Diseño\", \"Pintura\".",
        comission: "A specific commission percentage for this artwork, overriding the Prixer's default commission.",
        discountId: "The `_id` of a specific discount from the `discounts` collection that applies to this art.",
        surchargeId: "An array of `_id`s from the `surcharges` collection that apply to this art.",
        exclusive: "Defines the exclusivity level: \"standard\", \"exclusive\", or \"private\".",
        status: "The current status of the artwork (e.g., \"active\", \"pending_review\", \"rejected\").",
        visible: "Master flag to control if the art appears on the public site. Can be toggled by an admin.",
        disabledReason: "An explanation from an admin for why `visible` was set to `false`.",
        points: "A score or ranking value assigned by an admin to influence sorting or visibility.",
        createdOn: "The timestamp when the art document was created.",
        crops: "An array containing pre-calculated crop data for different product aspect ratios. See details below.",
        certificate: "An object containing details for a certificate of authenticity. See details below.",
        selled: "A counter for how many times this art has been sold. (This field seems to be calculated on the fly in some services).",
    },

    crops: {
        title: "The `crops` Object",
        description: "The `crops` array stores information about how the master image should be cropped to fit various product dimensions (e.g., a square canvas vs. a panoramic print). This data is typically generated on the frontend during the art upload process.",
        fields: {
            name: "Identifier for the crop, often the aspect ratio (e.g., \"1:1\", \"16:9\").",
            aspect: "The numerical aspect ratio (e.g., 1, 1.777).",
            crop: "Contains `x` and `y` coordinates (from 0 to 1) for the top-left corner of the crop.",
            zoom: "The zoom level applied to the image before cropping.",
            croppedAreaPixels: "The exact pixel dimensions and coordinates of the crop on the original image.",
        }
    },

    certificate: {
        title: "The `certificate` Object",
        description: "This object stores unique identifiers for generating a certificate of authenticity when a piece of art is sold.",
        fields: {
            code: "A prefix or unique code for the certificate.",
            serial: "A unique serial number for the artwork.",
            sequence: "A sequence number, often used if the art is part of a limited edition series.",
        }
    }
};

const es = {
    title: "Esquema de Base de Datos: Colección `arts`",
    description: "La colección `arts` almacena todos los metadatos de cada obra de arte subida a la plataforma. Cada documento representa una única obra creativa y la vincula con el artista (Prixer) que la creó.",
    keyConcept: "<strong>Concepto Clave:</strong> Un documento de `Arte` es distinto de un `Producto`. Un `Arte` es la obra creativa en sí, mientras que un `Producto` es el artículo físico (como una camiseta o un lienzo) en el que se imprime el arte.",
    
    exampleTitle: "Documento de Arte de Ejemplo",
    exampleDesc: "A continuación se muestra un ejemplo de un documento típico que se encuentra en la colección `arts`.",
    
    fieldsTitle: "Campos Principales del Esquema de Arte",
    nestedTitle: "Esquemas de Objetos Anidados",

    labels: {
        fieldName: "Nombre del Campo",
        type: "Tipo",
        description: "Descripción",
    },

    fields: {
        _id: "Identificador único de MongoDB para el documento de arte.",
        artId: "Un ID único y legible por humanos (p. ej., de `nanoid`) para la obra de arte.",
        title: "El título de la obra de arte.",
        description: "Una descripción detallada de la obra de arte.",
        prixerUsername: "El nombre de usuario del artista (Prixer). Este es el identificador principal de cara al usuario.",
        userId: "El `ObjectId` estable del artista de la colección `users`. Se utiliza para uniones (joins) de base de datos.",
        owner: "Campo heredado o alternativo para `prixerUsername`. Se recomienda depender de `prixerUsername`.",
        category: "La categoría principal del arte (p. ej., \"Playas\", \"Abstracto\").",
        tags: "Un array de palabras clave para búsqueda y descubrimiento.",
        artLocation: "La URL del archivo de imagen maestro, de alta resolución (procesado), almacenado en DigitalOcean Spaces.",
        imageUrl: "A menudo un duplicado de `artLocation`, que representa la URL de la imagen principal.",
        thumbUrls: "URLs a varios tamaños de miniaturas pregeneradas de la obra de arte para mejorar el rendimiento.",
        thumbnailUrl: "Una URL de miniatura genérica, potencialmente un campo heredado.",
        publicId: "Un identificador de un servicio de alojamiento de imágenes heredado (p. ej., Cloudinary).",
        originalPhoto: "Grupo de campos (`...Width`, `...Height`, `...Iso`, `...Ppi`) que almacenan metadatos EXIF de la imagen original subida.",
        artType: "El tipo de arte, p. ej., \"Foto\", \"Diseño\", \"Pintura\".",
        comission: "Un porcentaje de comisión específico para esta obra de arte, que anula la comisión predeterminada del Prixer.",
        discountId: "El `_id` de un descuento específico de la colección `discounts` que se aplica a este arte.",
        surchargeId: "Un array de `_id`s de la colección `surcharges` que se aplican a este arte.",
        exclusive: "Define el nivel de exclusividad: \"standard\", \"exclusive\" o \"private\".",
        status: "El estado actual de la obra de arte (p. ej., \"active\", \"pending_review\", \"rejected\").",
        visible: "Bandera maestra para controlar si el arte aparece en el sitio público. Puede ser activada/desactivada por un administrador.",
        disabledReason: "Una explicación de un administrador de por qué `visible` se estableció en `false`.",
        points: "Un puntaje o valor de clasificación asignado por un administrador para influir en el orden o la visibilidad.",
        createdOn: "La marca de tiempo de cuándo se creó el documento de arte.",
        crops: "Un array que contiene datos de recorte precalculados para diferentes relaciones de aspecto de productos. Ver detalles a continuación.",
        certificate: "Un objeto que contiene detalles para un certificado de autenticidad. Ver detalles a continuación.",
        selled: "Un contador de cuántas veces se ha vendido este arte. (Este campo parece calcularse sobre la marcha en algunos servicios).",
    },

    crops: {
        title: "El Objeto `crops`",
        description: "El array `crops` almacena información sobre cómo la imagen maestra debe ser recortada para adaptarse a diversas dimensiones de productos (p. ej., un lienzo cuadrado frente a una impresión panorámica). Estos datos se generan típicamente en el frontend durante el proceso de carga del arte.",
        fields: {
            name: "Identificador para el recorte, a menudo la relación de aspecto (p. ej., \"1:1\", \"16:9\").",
            aspect: "La relación de aspecto numérica (p. ej., 1, 1.777).",
            crop: "Contiene coordenadas `x` e `y` (de 0 a 1) para la esquina superior izquierda del recorte.",
            zoom: "El nivel de zoom aplicado a la imagen antes de recortar.",
            croppedAreaPixels: "Las dimensiones y coordenadas exactas en píxeles del recorte en la imagen original.",
        }
    },

    certificate: {
        title: "El Objeto `certificate`",
        description: "Este objeto almacena identificadores únicos para generar un certificado de autenticidad cuando se vende una obra de arte.",
        fields: {
            code: "Un prefijo o código único para el certificado.",
            serial: "Un número de serie único para la obra de arte.",
            sequence: "Un número de secuencia, a menudo utilizado si el arte es parte de una serie de edición limitada.",
        }
    }
};

export const content = { en, es };

export const codeBlocks = {
    artSchemaExample: `
{
  "_id": ObjectId("615b3f3e8c9b4d0011f1e2a3"),
  "artId": "nanoid_string_unique_to_art",
  "title": "Caribbean Sunset",
  "description": "A vibrant sunset over the Caribbean sea, captured in stunning detail.",
  "prixerUsername": "johndoe",
  "userId": "60d0fe4f5311236168a109ca",
  "category": "Playas",
  "tags": ["sunset", "beach", "ocean", "caribbean"],
  "artLocation": "https://bucket.digitaloceanspaces.com/arte_procesado/sunset_q50.webp",
  "imageUrl": "https://bucket.digitaloceanspaces.com/arte_procesado/sunset_q50.webp",
  "smallThumbUrl": "...",
  "mediumThumbUrl": "...",
  "largeThumbUrl": "...",
  "squareThumbUrl": "...",
  "artType": "Foto",
  "comission": 15,
  "exclusive": "standard",
  "status": "active",
  "visible": true,
  "disabledReason": null,
  "points": 100,
  "discountId": null,
  "surchargeId": [],
  "createdOn": ISODate("2023-10-27T10:00:00.000Z"),
  "crops": [
    {
      "name": "1:1",
      "aspect": 1,
      "thumb": "url_to_cropped_thumb.webp",
      // ... crop data
    }
  ],
  "certificate": {
    "code": "PXL-ART-001",
    "serial": 12345,
    "sequence": 1
  }
}
`
};