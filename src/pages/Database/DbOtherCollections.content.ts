const en = {
    // --- Dev Content ---
    dev: {
        title: "Database Schema: Supporting Collections",
        description: "This document details the schemas for several key collections that support the core functionality of the platform. These include the wallet system (`accounts`, `movements`), dynamic pricing adjustments (`discounts`, `surcharges`), and various site content and configuration collections (`testimonial`, `carousel`, `termsAndConditions`, `paymentMethod`, `shippingMethod`).",
        
        // Table Headers
        tableHeaders: {
            fieldName: "Field Name",
            type: "Type",
            description: "Description",
        },

        // Accounts Collection
        accounts: {
            title: "`accounts` Collection (Wallets)",
            description: "The `accounts` collection represents the digital wallets for users, primarily Prixers. Each document is a simple record of a user's balance. All modifications to this balance are recorded as immutable transactions in the `movements` collection.",
            alert: "<strong>Key Relationship:</strong> An `account` is linked via its <code>_id</code> to the <code>account</code> field in a single document in the `users` collection (a one-to-one relationship).",
            fields: {
                _id: "A 24-character `nanoid` string serving as the unique identifier. This ID is stored in the corresponding user's document.",
                balance: "The current monetary balance in the wallet, stored as a floating-point number. Initialized to 0 if not provided.",
            }
        },

        // Movements Collection
        movements: {
            title: "`movements` Collection (Transactions)",
            description: "This collection serves as an immutable ledger, recording every transaction that affects a user's wallet. Every document represents a single deposit or withdrawal. Creating or reversing a movement is always performed within a database transaction to ensure the corresponding `account` balance is updated atomically and consistently.",
            alert: "<strong>Key Relationships:</strong> Each movement is linked to one `account` via the <code>destinatary</code> field. It can also be optionally linked to an `order` that generated the movement (e.g., for a commission).",
            fields: {
                _id: "Unique MongoDB identifier for the movement.",
                date: "Timestamp of when the transaction occurred.",
                destinatary: "The `_id` of the account (from the `accounts` collection) that this movement affects.",
                description: "A human-readable description of the transaction (e.g., \"Commission for order #1234\").",
                type: "The type of movement. Must be either \"Depósito\" (Deposit) or \"Retiro\" (Withdrawal).",
                value: "The positive monetary value of the transaction. The service layer ensures this is always a positive number.",
                order: "Optional. The ObjectId of the `order` that generated this commission movement, stored as a string.",
                createdBy: "The username of the admin who initiated the movement.",
                createdOn: "Timestamp of when the movement document was created.",
                item: "Optional. An object containing a URL to a related file, such as a payment voucher. Example: `{ url: \"...\" }`",
            }
        },

        // Adjustments Collections
        adjustments: {
            title: "`discounts` & `surcharges` Collections",
            description: "These two collections manage dynamic price adjustments. They share an almost identical structure but have opposite effects on the final price. Surcharges add to the price, while discounts subtract from it. The system calculates final prices by first applying all applicable surcharges to a base price, and then applying all applicable discounts to the result.",
            alert: "<strong>Applicability Logic:</strong> An adjustment applies if its `active` flag is true, the current date falls within its `dateRange` (if defined), and one of the following is true:",
            alertList: [
                "`appliesToAllProducts` is true.",
                "The product/variant ID is listed in `applicableProducts`.",
                "The art ID is listed in `applicableArts`."
            ],
            alertSuffix: "Specific adjustments for users are handled via `entityOverrides`.",
            fields: {
                _id: "Unique identifier for the adjustment.",
                name: "The public name of the discount or surcharge (e.g., \"Holiday Sale\").",
                description: "Internal description of the adjustment's purpose.",
                active: "A global flag to enable or disable the adjustment.",
                adjustmentMethod: "How the value is applied. Must be \"absolute\" (a fixed amount) or \"percentage\".",
                defaultValue: "The numeric value of the adjustment (e.g., 10 for 10% or 5 for $5.00).",
                applicableProducts: "Array of tuples `[productId, variantId?]` that this adjustment applies to. `variantId` is optional; if omitted, it applies to all variants of the product.",
                applicableArts: "An array of art `_id`s that this adjustment applies to.",
                appliesToAllProducts: "If true, this adjustment applies to all products, ignoring `applicableProducts`.",
                appliestoAllArts: "If true, this adjustment applies to all arts, ignoring `applicableArts`.",
                dateRange: "An optional object with `start` and `end` Date fields to limit the adjustment's active period.",
                entityOverrides: "Allows for specific adjustments for certain users or groups. Example of an object in the array:",
                recipients: "<Chip label=\"Surcharges Only\" size=\"small\" /> Defines who receives the extra funds from a surcharge. Follows the same structure as `entityOverrides`.",
            }
        },

        // Testimonials Collection
        testimonials: {
            title: "`testimonial` Collection",
            description: "This collection stores testimonials for display on public-facing pages of the website, such as the homepage. Their display order can be managed via the `position` field.",
            fields: {
                _id: "Unique identifier for the testimonial.",
                type: "A category for the testimonial (e.g., \"Client\", \"Prixer\").",
                name: "The name of the person giving the testimonial.",
                value: "The main text/quote of the testimonial.",
                avatar: "URL to the person's avatar image.",
                footer: "Optional. A short line of text under the name (e.g., \"CEO of Company\").",
                position: "An integer used for manual sorting of testimonials. Lower numbers appear first.",
                status: "A flag to control the visibility of the testimonial on the live site.",
            }
        },

        // Carousel Collection
        carousel: {
            title: "`carousel` Collection",
            description: "Manages the images displayed in the homepage hero carousel. There are separate sets of images for desktop and mobile views, distinguished by the `type` field.",
            fields: {
                _id: "Unique identifier for the carousel item.",
                position: "An integer for sorting the images within their type. Lower numbers appear first.",
                type: "The target viewport. Must be \"desktop\" or \"mobile\".",
                imageURL: "The public URL of the carousel image.",
            }
        },

        // Terms Collection
        terms: {
            title: "`termsAndConditions` Collection",
            description: "This collection is expected to contain only a single document that holds the current text for the platform's Terms and Conditions.",
            alert: "<strong>Important Side-Effect:</strong> When the terms and conditions are updated, a transactional operation is triggered that sets the <code>termsAgree</code> flag to <code>false</code> for all users with a Prixer profile. This forces all Prixers to re-accept the new terms.",
            fields: {
                termsAndConditions: "The full text content of the terms and conditions, likely containing HTML or Markdown.",
            }
        },

        // Methods Collection
        methods: {
            title: "`paymentMethod` & `shippingMethod` Collections",
            description: "These collections define the available payment and shipping options that can be selected during the checkout process when creating an order. They are managed by administrators.",
            alert: "<strong>Key Relationship:</strong> These methods are referenced within documents in the `orders` collection.",
            paymentTitle: "`paymentMethod` Schema",
            shippingTitle: "`shippingMethod` Schema",
            paymentFields: {
                _id: "Unique identifier for the payment method.",
                active: "Controls if the method is available for selection.",
                name: "The display name of the method (e.g., \"Zelle\", \"Pago Móvil\").",
                instructions: "Optional instructions for the user (e.g., account details).",
                createdBy: "Username of the admin who created it.",
                createdOn: "Creation timestamp.",
            },
            shippingFields: {
                _id: "Unique identifier for the shipping method.",
                active: "Controls if the method is available for selection.",
                name: "The display name of the method (e.g., \"Delivery Caracas\", \"MRW\").",
                price: "The cost associated with this shipping method, stored as a string.",
                createdBy: "Username of the admin who created it.",
                createdOn: "Creation timestamp.",
            }
        },
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Esquema de Base de Datos: Colecciones de Soporte",
        description: "Este documento detalla los esquemas de varias colecciones clave que soportan la funcionalidad principal de la plataforma. Estas incluyen el sistema de billeteras (`accounts`, `movements`), ajustes dinámicos de precios (`discounts`, `surcharges`), y varias colecciones de contenido y configuración del sitio (`testimonial`, `carousel`, `termsAndConditions`, `paymentMethod`, `shippingMethod`).",
        
        // Table Headers
        tableHeaders: {
            fieldName: "Nombre del Campo",
            type: "Tipo",
            description: "Descripción",
        },

        // Accounts Collection
        accounts: {
            title: "Colección `accounts` (Billeteras)",
            description: "La colección `accounts` representa las billeteras digitales de los usuarios, principalmente de los Prixers. Cada documento es un registro simple del saldo de un usuario. Todas las modificaciones a este saldo se registran como transacciones inmutables en la colección `movements`.",
            alert: "<strong>Relación Clave:</strong> Una `account` se vincula a través de su <code>_id</code> al campo <code>account</code> en un único documento de la colección `users` (una relación uno a uno).",
            fields: {
                _id: "Una cadena `nanoid` de 24 caracteres que sirve como identificador único. Este ID se almacena en el documento del usuario correspondiente.",
                balance: "El saldo monetario actual en la billetera, almacenado como un número de punto flotante. Se inicializa en 0 si no se proporciona.",
            }
        },

        // Movements Collection
        movements: {
            title: "Colección `movements` (Transacciones)",
            description: "Esta colección sirve como un libro contable inmutable, registrando cada transacción que afecta la billetera de un usuario. Cada documento representa un único depósito o retiro. Crear o revertir un movimiento siempre se realiza dentro de una transacción de base de datos para asegurar que el saldo de la `account` correspondiente se actualice de manera atómica y consistente.",
            alert: "<strong>Relaciones Clave:</strong> Cada movimiento está vinculado a una `account` a través del campo <code>destinatary</code>. También puede vincularse opcionalmente a una `order` que generó el movimiento (p. ej., por una comisión).",
            fields: {
                _id: "Identificador único de MongoDB para el movimiento.",
                date: "Marca de tiempo de cuándo ocurrió la transacción.",
                destinatary: "El `_id` de la cuenta (de la colección `accounts`) que este movimiento afecta.",
                description: "Una descripción legible por humanos de la transacción (p. ej., \"Comisión por orden #1234\").",
                type: "El tipo de movimiento. Debe ser \"Depósito\" o \"Retiro\".",
                value: "El valor monetario positivo de la transacción. La capa de servicio asegura que este número sea siempre positivo.",
                order: "Opcional. El ObjectId de la `order` que generó este movimiento de comisión, almacenado como una cadena.",
                createdBy: "El nombre de usuario del administrador que inició el movimiento.",
                createdOn: "Marca de tiempo de cuándo se creó el documento del movimiento.",
                item: "Opcional. Un objeto que contiene una URL a un archivo relacionado, como un comprobante de pago. Ejemplo: `{ url: \"...\" }`",
            }
        },

        // Adjustments Collections
        adjustments: {
            title: "Colecciones `discounts` y `surcharges`",
            description: "Estas dos colecciones gestionan los ajustes dinámicos de precios. Comparten una estructura casi idéntica pero tienen efectos opuestos en el precio final. Los recargos (surcharges) suman al precio, mientras que los descuentos (discounts) restan. El sistema calcula los precios finales aplicando primero todos los recargos aplicables a un precio base, y luego aplicando todos los descuentos aplicables al resultado.",
            alert: "<strong>Lógica de Aplicabilidad:</strong> Un ajuste se aplica si su bandera `active` es verdadera, la fecha actual está dentro de su `dateRange` (si está definido), y una de las siguientes condiciones es cierta:",
            alertList: [
                "`appliesToAllProducts` es verdadero.",
                "El ID del producto/variante está en la lista de `applicableProducts`.",
                "El ID del arte está en la lista de `applicableArts`."
            ],
            alertSuffix: "Los ajustes específicos para usuarios se manejan a través de `entityOverrides`.",
            fields: {
                _id: "Identificador único para el ajuste.",
                name: "El nombre público del descuento o recargo (p. ej., \"Venta de Navidad\").",
                description: "Descripción interna del propósito del ajuste.",
                active: "Una bandera global para habilitar o deshabilitar el ajuste.",
                adjustmentMethod: "Cómo se aplica el valor. Debe ser \"absolute\" (una cantidad fija) o \"percentage\" (porcentaje).",
                defaultValue: "El valor numérico del ajuste (p. ej., 10 para 10% o 5 para $5.00).",
                applicableProducts: "Array de tuplas `[productId, variantId?]` a las que se aplica este ajuste. `variantId` es opcional; si se omite, se aplica a todas las variantes del producto.",
                applicableArts: "Un array de `_id`s de arte a los que se aplica este ajuste.",
                appliesToAllProducts: "Si es verdadero, este ajuste se aplica a todos los productos, ignorando `applicableProducts`.",
                appliestoAllArts: "Si es verdadero, este ajuste se aplica a todas las artes, ignorando `applicableArts`.",
                dateRange: "Un objeto opcional con campos de fecha `start` y `end` para limitar el período activo del ajuste.",
                entityOverrides: "Permite ajustes específicos para ciertos usuarios o grupos. Ejemplo de un objeto en el array:",
                recipients: "<Chip label=\"Solo Recargos\" size=\"small\" /> Define quién recibe los fondos adicionales de un recargo. Sigue la misma estructura que `entityOverrides`.",
            }
        },

        // Testimonials Collection
        testimonials: {
            title: "Colección `testimonial`",
            description: "Esta colección almacena testimonios para mostrar en las páginas públicas del sitio web, como la página de inicio. Su orden de visualización se puede gestionar a través del campo `position`.",
            fields: {
                _id: "Identificador único para el testimonio.",
                type: "Una categoría para el testimonio (p. ej., \"Cliente\", \"Prixer\").",
                name: "El nombre de la persona que da el testimonio.",
                value: "El texto principal o cita del testimonio.",
                avatar: "URL a la imagen de avatar de la persona.",
                footer: "Opcional. Una línea corta de texto debajo del nombre (p. ej., \"CEO de la Empresa\").",
                position: "Un entero usado para la ordenación manual de los testimonios. Los números más bajos aparecen primero.",
                status: "Una bandera para controlar la visibilidad del testimonio en el sitio en vivo.",
            }
        },

        // Carousel Collection
        carousel: {
            title: "Colección `carousel`",
            description: "Gestiona las imágenes que se muestran en el carrusel principal de la página de inicio. Hay conjuntos de imágenes separados para las vistas de escritorio y móvil, distinguidos por el campo `type`.",
            fields: {
                _id: "Identificador único para el elemento del carrusel.",
                position: "Un entero para ordenar las imágenes dentro de su tipo. Los números más bajos aparecen primero.",
                type: "El viewport de destino. Debe ser \"desktop\" o \"mobile\".",
                imageURL: "La URL pública de la imagen del carrusel.",
            }
        },

        // Terms Collection
        terms: {
            title: "Colección `termsAndConditions`",
            description: "Se espera que esta colección contenga un único documento que almacena el texto actual de los Términos y Condiciones de la plataforma.",
            alert: "<strong>Efecto Secundario Importante:</strong> Cuando se actualizan los términos y condiciones, se dispara una operación transaccional que establece la bandera <code>termsAgree</code> en <code>false</code> para todos los usuarios con perfil de Prixer. Esto obliga a todos los Prixers a volver a aceptar los nuevos términos.",
            fields: {
                termsAndConditions: "El contenido de texto completo de los términos y condiciones, probablemente conteniendo HTML o Markdown.",
            }
        },

        // Methods Collection
        methods: {
            title: "Colecciones `paymentMethod` y `shippingMethod`",
            description: "Estas colecciones definen las opciones de pago y envío disponibles que se pueden seleccionar durante el proceso de pago al crear un pedido. Son gestionadas por los administradores.",
            alert: "<strong>Relación Clave:</strong> Estos métodos se referencian dentro de los documentos en la colección `orders`.",
            paymentTitle: "Esquema de `paymentMethod`",
            shippingTitle: "Esquema de `shippingMethod`",
            paymentFields: {
                _id: "Identificador único para el método de pago.",
                active: "Controla si el método está disponible para su selección.",
                name: "El nombre para mostrar del método (p. ej., \"Zelle\", \"Pago Móvil\").",
                instructions: "Instrucciones opcionales para el usuario (p. ej., detalles de la cuenta).",
                createdBy: "Nombre de usuario del administrador que lo creó.",
                createdOn: "Marca de tiempo de creación.",
            },
            shippingFields: {
                _id: "Identificador único para el método de envío.",
                active: "Controla si el método está disponible para su selección.",
                name: "El nombre para mostrar del método (p. ej., \"Delivery Caracas\", \"MRW\").",
                price: "El costo asociado con este método de envío, almacenado como una cadena.",
                createdBy: "Nombre de usuario del administrador que lo creó.",
                createdOn: "Marca de tiempo de creación.",
            }
        },
    }
};

export const content = { en, es };

export const codeBlocks = {
    entityOverrideExample: `
{
  "id": "60c7834a33cab800115422e2", // Corresponds to a user._id
  "name": "VIP User Discount",
  "type": "user",
  "adjustmentMethod": "absolute",
  "customValue": 15
}
`,
};