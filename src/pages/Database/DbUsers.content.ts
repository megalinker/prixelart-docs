const en = {
    title: "Database Schema: `users` Collection",
    description: "The `users` collection is the central repository for identity and profile information across the Prixelart platform. It's a unified collection that stores data for all user types, including regular consumers, artists (Prixers), and potentially other roles.",
    keyConcept: "<strong>Key Architectural Decision:</strong> A user is designated a \"Prixer\" when their `role` array includes the string `\"Prixer\"`. All Prixer-specific public profile data is then stored in an embedded `prixer` sub-document within the main user object. This avoids a separate collection and keeps related data colocated.",
    
    exampleTitle: "Example User Document",
    exampleDesc: "Below is an example of a complete user document who is also a Prixer. Note the nested `prixer` object and how its fields can override the base user fields for the public profile.",

    mainSchemaTitle: "Main User Schema Fields",
    mainSchemaHeaders: {
        field: "Field Name",
        type: "Type",
        required: "Required",
        desc: "Description"
    },
    mainSchemaFields: [
        { field: "_id", type: "ObjectId", required: "Yes", desc: "Unique MongoDB identifier for the user." },
        { field: "firstName", type: "String", required: "Yes", desc: "User's first name." },
        { field: "lastName", type: "String", required: "Yes", desc: "User's last name." },
        { field: "username", type: "String", required: "Optional", desc: "Unique username. While optional for consumers, it's a key identifier for Prixers and used in profile URLs." },
        { field: "email", type: "String", required: "Yes", desc: "Unique email address, used for login and communication." },
        { field: "password", type: "String", required: "Optional", desc: "Bcrypt-hashed password. Not present for users who sign up via social logins." },
        { field: "role", type: "Array of Strings", required: "Yes", desc: "Defines user's roles (e.g., \"Consumer\", \"Prixer\"). This array directly controls permissions and capabilities." },
        { field: "active", type: "Boolean", required: "Yes", desc: "Indicates if the user account is active or has been disabled by an admin." },
        { field: "account", type: "String", required: "Optional", desc: "A 24-character `nanoid` string that links to the user's wallet in the `accounts` collection." },
        { field: "avatar", type: "String", required: "Optional", desc: "URL to the user's primary profile picture (for internal/account use)." },
        { field: "phone", type: "String", required: "Optional", desc: "User's primary contact phone number." },
        { field: "address / shippingAddress / billingAddress", type: "String", required: "Optional", desc: "Stores default address information for the user, often used for order fulfillment." },
        { field: "city / country", type: "String", required: "Optional", desc: "User's location details." },
        { field: "ci", type: "String", required: "Optional", desc: "National Identity Card number (Cédula de Identidad), for billing/shipping." },
        { field: "birthdate", type: "Date", required: "Optional", desc: "User's date of birth." },
        { field: "gender", type: "String", required: "Optional", desc: "User's gender identity." },
        { field: "login_count", type: "Number", required: "Optional", desc: "A counter for the number of times the user has logged in." },
        { field: "instagram / twitter / facebook", type: "String", required: "Optional", desc: "User's personal social media handles. Can be overridden by Prixer-specific handles." },
        { field: "prixer", type: "Object", required: "No", desc: "An embedded document containing all Prixer-specific profile data. See details below." }
    ],

    prixerSchemaTitle: "Embedded `prixer` Sub-document Schema",
    prixerSchemaDesc: "This object only exists for users with the \"Prixer\" role. It holds all public-facing information for an artist's profile. Fields here will override the equivalent fields on the main user object when displaying the public Prixer profile.",
    prixerSchemaHeaders: { // <-- ADDED THIS
        field: "Field Name",
        type: "Type",
        desc: "Description"
    },
    prixerSchemaFields: [
        { field: "specialty", type: "Array of Strings", desc: "The artistic specialties of the Prixer (e.g., \"Photography\", \"Illustration\")." },
        { field: "description", type: "String", desc: "A short bio or tagline for the Prixer's profile." },
        { field: "instagram / twitter / facebook / phone", type: "String", desc: "Prixer-specific social media handles and phone number. These <strong>override</strong> the top-level user fields for the public artist profile." },
        { field: "avatar", type: "String", desc: "URL to the Prixer's public avatar. <strong>Overrides</strong> the main user avatar on the artist profile." },
        { field: "status", type: "Boolean", desc: "Controls the visibility of the Prixer's profile on the public site. Can be toggled by an admin." },
        { field: "termsAgree", type: "Boolean", desc: "A flag indicating whether the Prixer has agreed to the latest version of the Terms and Conditions." },
        { field: "bio", type: "Object (Record<string, string[]>)", desc: "A flexible object for a longer bio, e.g., `{\"About Me\": [\"paragraph1\"], \"My Gear\": [\"camera_model\"]}`." }
    ],

    relationshipsTitle: "Relationships to Other Collections",
    relationshipsDesc: "The `users` collection is highly interconnected with other parts of the system:",
    relationships: [
        "<strong>`accounts`</strong>: The `user.account` field contains a `nanoid` that serves as the `_id` for a document in the `accounts` collection. This document holds the user's wallet balance.",
        "<strong>`arts`</strong>: The `user.username` of a Prixer is stored in the `art.prixerUsername` field, linking an art piece to its creator.",
        "<strong>`orders` / `orderArchive`</strong>: The user's `_id` and contact details (email, name, address) are denormalized and stored in the `consumerDetails` object within an order to preserve a snapshot of the customer information at the time of purchase."
    ]
};

const es = {
    title: "Esquema de Base de Datos: Colección `users`",
    description: "La colección `users` es el repositorio central de información de identidad y perfil en toda la plataforma Prixelart. Es una colección unificada que almacena datos para todos los tipos de usuarios, incluyendo consumidores regulares, artistas (Prixers) y potencialmente otros roles.",
    keyConcept: "<strong>Decisión Arquitectónica Clave:</strong> Un usuario es designado como \"Prixer\" cuando su arreglo `role` incluye la cadena `\"Prixer\"`. Todos los datos del perfil público específicos del Prixer se almacenan en un sub-documento embebido `prixer` dentro del objeto principal del usuario. Esto evita una colección separada y mantiene los datos relacionados co-ubicados.",
    
    exampleTitle: "Documento de Usuario de Ejemplo",
    exampleDesc: "A continuación se muestra un ejemplo de un documento de usuario completo que también es un Prixer. Nótese el objeto anidado `prixer` y cómo sus campos pueden sobreescribir los campos del usuario base para el perfil público.",

    mainSchemaTitle: "Campos del Esquema Principal de Usuario",
    mainSchemaHeaders: { // <-- ADDED THIS
        field: "Nombre del Campo",
        type: "Tipo",
        required: "Requerido",
        desc: "Descripción"
    },
    mainSchemaFields: [
        { field: "_id", type: "ObjectId", required: "Sí", desc: "Identificador único de MongoDB para el usuario." },
        { field: "firstName", type: "String", required: "Sí", desc: "Nombre del usuario." },
        { field: "lastName", type: "String", required: "Sí", desc: "Apellido del usuario." },
        { field: "username", type: "String", required: "Opcional", desc: "Nombre de usuario único. Aunque es opcional para los consumidores, es un identificador clave para los Prixers y se usa en las URLs de sus perfiles." },
        { field: "email", type: "String", required: "Sí", desc: "Dirección de correo electrónico única, usada para iniciar sesión y comunicaciones." },
        { field: "password", type: "String", required: "Opcional", desc: "Contraseña hasheada con Bcrypt. No está presente para usuarios que se registran a través de inicios de sesión sociales." },
        { field: "role", type: "Array de Strings", required: "Sí", desc: "Define los roles del usuario (p. ej., \"Consumer\", \"Prixer\"). Este arreglo controla directamente los permisos y capacidades." },
        { field: "active", type: "Boolean", required: "Sí", desc: "Indica si la cuenta de usuario está activa o ha sido deshabilitada por un administrador." },
        { field: "account", type: "String", required: "Opcional", desc: "Una cadena `nanoid` de 24 caracteres que enlaza a la billetera del usuario en la colección `accounts`." },
        { field: "avatar", type: "String", required: "Opcional", desc: "URL de la foto de perfil principal del usuario (para uso interno/de cuenta)." },
        { field: "phone", type: "String", required: "Opcional", desc: "Número de teléfono de contacto principal del usuario." },
        { field: "address / shippingAddress / billingAddress", type: "String", required: "Opcional", desc: "Almacena la información de la dirección predeterminada del usuario, a menudo utilizada para el despacho de pedidos." },
        { field: "city / country", type: "String", required: "Opcional", desc: "Detalles de la ubicación del usuario." },
        { field: "ci", type: "String", required: "Opcional", desc: "Número de Cédula de Identidad, para facturación/envío." },
        { field: "birthdate", type: "Date", required: "Opcional", desc: "Fecha de nacimiento del usuario." },
        { field: "gender", type: "String", required: "Opcional", desc: "Identidad de género del usuario." },
        { field: "login_count", type: "Number", required: "Opcional", desc: "Un contador del número de veces que el usuario ha iniciado sesión." },
        { field: "instagram / twitter / facebook", type: "String", required: "Opcional", desc: "Nombres de usuario de redes sociales personales del usuario. Pueden ser sobreescritos por los específicos del Prixer." },
        { field: "prixer", type: "Object", required: "No", desc: "Un documento embebido que contiene todos los datos del perfil específicos del Prixer. Ver detalles a continuación." }
    ],

    prixerSchemaTitle: "Esquema del Sub-documento Embebido `prixer`",
    prixerSchemaDesc: "Este objeto solo existe para usuarios con el rol \"Prixer\". Contiene toda la información pública del perfil de un artista. Los campos aquí sobreescribirán los campos equivalentes en el objeto principal del usuario al mostrar el perfil público del Prixer.",
    prixerSchemaHeaders: { // <-- ADDED THIS
        field: "Nombre del Campo",
        type: "Tipo",
        desc: "Descripción"
    },
    prixerSchemaFields: [
        { field: "specialty", type: "Array de Strings", desc: "Las especialidades artísticas del Prixer (p. ej., \"Fotografía\", \"Ilustración\")." },
        { field: "description", type: "String", desc: "Una biografía corta o lema para el perfil del Prixer." },
        { field: "instagram / twitter / facebook / phone", type: "String", desc: "Nombres de usuario de redes sociales y número de teléfono específicos del Prixer. Estos <strong>sobreescriben</strong> los campos del usuario de nivel superior para el perfil público del artista." },
        { field: "avatar", type: "String", desc: "URL del avatar público del Prixer. <strong>Sobreescribe</strong> el avatar principal del usuario en el perfil del artista." },
        { field: "status", type: "Boolean", desc: "Controla la visibilidad del perfil del Prixer en el sitio público. Puede ser activado/desactivado por un administrador." },
        { field: "termsAgree", type: "Boolean", desc: "Una bandera que indica si el Prixer ha aceptado la última versión de los Términos y Condiciones." },
        { field: "bio", type: "Object (Record<string, string[]>)", desc: "Un objeto flexible para una biografía más larga, p. ej., `{\"Sobre Mí\": [\"párrafo1\"], \"Mi Equipo\": [\"modelo_cámara\"]}`." }
    ],

    relationshipsTitle: "Relaciones con Otras Colecciones",
    relationshipsDesc: "La colección `users` está altamente interconectada con otras partes del sistema:",
    relationships: [
        "<strong>`accounts`</strong>: El campo `user.account` contiene un `nanoid` que sirve como el `_id` para un documento en la colección `accounts`. Este documento contiene el saldo de la billetera del usuario.",
        "<strong>`arts`</strong>: El `user.username` de un Prixer se almacena en el campo `art.prixerUsername`, enlazando una pieza de arte con su creador.",
        "<strong>`orders` / `orderArchive`</strong>: El `_id` del usuario y sus detalles de contacto (correo, nombre, dirección) se desnormalizan y almacenan en el objeto `consumerDetails` dentro de una orden para preservar una instantánea de la información del cliente en el momento de la compra."
    ]
};

export const content = { en, es };

export const codeBlocks = {
    userSchemaExample: `
{
  "_id": ObjectId("60d0fe4f5311236168a109ca"),
  "firstName": "John",
  "lastName": "Doe",
  "username": "johndoe",
  "email": "john.doe@example.com",
  "password": "bcrypt_hashed_password_string",
  "role": ["Consumer", "Prixer"],
  "active": true,
  "account": "Abc123Def456Ghi789Jkl",
  "avatar": "https://path.to/user_avatar.jpg",
  "phone": "123-456-7890",
  "city": "Caracas",
  "country": "Venezuela",
  "shippingAddress": "Av. Principal, Edificio Central, Apt 5A",
  "instagram": "johndoe_personal",
  "prixer": {
    "specialty": ["Photography", "Digital Art"],
    "description": "Capturing moments and creating digital wonders.",
    "instagram": "johndoe_art", // This overrides the top-level instagram for the Prixer profile
    "avatar": "https://path.to/prixer_avatar.jpg", // This is the public-facing artist avatar
    "status": true,
    "termsAgree": true,
    "bio": { "About Me": ["paragraph 1 text...", "paragraph 2 text..."], "Gallery": ["img_url_1", "img_url_2"] }
  }
}
`
};