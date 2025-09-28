const en = {
    title: "Local Development Setup",
    description: "This guide provides a complete walkthrough for setting up the Prixelart backend on your local machine for development and testing purposes.",
    prerequisitesTitle: "Prerequisites",
    prerequisitesDesc: "Before you begin, ensure you have the following software installed on your system:",
    prerequisitesItems: [
        "Node.js (v18.x or later recommended)",
        "Yarn package manager (or npm)",
        "Docker and Docker Compose (for local database and file storage)",
        "Git",
        "A code editor like Visual Studio Code"
    ],
    toolsTitle: "Recommended Tools",
    toolsItems: [
        "MongoDB Compass or Studio 3T for interacting with the database.",
        "Postman or Insomnia for testing API endpoints."
    ],
    installationTitle: "Installation",
    installationDesc: "Start by cloning the repository and installing the necessary Node.js packages.",
    storageTitle: "Setting Up Local File Storage (MinIO)",
    storageDesc1: "Our backend uses an S3-compatible service for file uploads. For local development, we use MinIO, which runs in a Docker container and simulates the real cloud service. This prevents the need for production credentials and allows for offline development.",
    storageAlert: "Never use production credentials in your local `.env` file. Always use a local S3 alternative like MinIO.",
    storageStep1: "1. Start the MinIO container:",
    storageStep2: "2. Once it's running, open your browser and navigate to the MinIO console at `http://localhost:9001`. Log in with the credentials `minioadmin` / `minioadmin`.",
    storageStep3: "3. Create two buckets:",
    storageBuckets: [
        "`prixelart-public-dev` (Set Access Policy to `public`)",
        "`prixelart-private-dev` (Leave Access Policy as `private`)"
    ],
    envTitle: "Environment Variables",
    envDesc1: "The application relies on a `.env` file for configuration. Create one by copying the example file.",
    envDesc2: "Now, open the `.env` file and fill it with your local configuration. Use the values below as a template for a standard local setup.",
    seedingTitle: "Database Seeding (Optional but Recommended)",
    seedingDesc: "To ensure the application has all necessary initial data (like admin roles, permissions, etc.), you should run the database seed script.",
    runningTitle: "Running the Server",
    runningDesc1: "Once your `.env` file is configured, you can start the development server.",
    runningDesc2: "If everything is configured correctly, you should see a confirmation message in your terminal. The API will be available at the URL defined by your `PORT` variable (e.g., `http://localhost:8000`).",
    verifyingTitle: "Verifying the Setup",
    verifyingDesc1: "To confirm the server is running and accessible, you can use `curl` to hit the health-check endpoint.",
    verifyingDesc2: "Seeing this response means your backend setup is complete and successful!"
};

const es = {
    title: "Configuración de Desarrollo Local",
    description: "Esta guía proporciona un recorrido completo para configurar el backend de Prixelart en tu máquina local para fines de desarrollo y pruebas.",
    prerequisitesTitle: "Prerrequisitos",
    prerequisitesDesc: "Antes de comenzar, asegúrate de tener el siguiente software instalado en tu sistema:",
    prerequisitesItems: [
        "Node.js (v18.x o posterior recomendado)",
        "Gestor de paquetes Yarn (o npm)",
        "Docker y Docker Compose (para la base de datos local y el almacenamiento de archivos)",
        "Git",
        "Un editor de código como Visual Studio Code"
    ],
    toolsTitle: "Herramientas Recomendadas",
    toolsItems: [
        "MongoDB Compass o Studio 3T para interactuar con la base de datos.",
        "Postman o Insomnia para probar los endpoints de la API."
    ],
    installationTitle: "Instalación",
    installationDesc: "Comienza clonando el repositorio e instalando los paquetes de Node.js necesarios.",
    storageTitle: "Configurando Almacenamiento Local de Archivos (MinIO)",
    storageDesc1: "Nuestro backend utiliza un servicio compatible con S3 para la carga de archivos. Para el desarrollo local, usamos MinIO, que se ejecuta en un contenedor de Docker y simula el servicio real en la nube. Esto evita la necesidad de credenciales de producción y permite el desarrollo sin conexión.",
    storageAlert: "Nunca uses credenciales de producción en tu archivo `.env` local. Siempre usa una alternativa de S3 local como MinIO.",
    storageStep1: "1. Inicia el contenedor de MinIO:",
    storageStep2: "2. Una vez que esté en ejecución, abre tu navegador y navega a la consola de MinIO en `http://localhost:9001`. Inicia sesión con las credenciales `minioadmin` / `minioadmin`.",
    storageStep3: "3. Crea dos buckets:",
    storageBuckets: [
        "`prixelart-public-dev` (Establece la Política de Acceso a `public`)",
        "`prixelart-private-dev` (Deja la Política de Acceso como `private`)"
    ],
    envTitle: "Variables de Entorno",
    envDesc1: "La aplicación depende de un archivo `.env` para la configuración. Crea uno copiando el archivo de ejemplo.",
    envDesc2: "Ahora, abre el archivo `.env` y llénalo con tu configuración local. Usa los valores a continuación como plantilla para una configuración local estándar.",
    seedingTitle: "Poblado de la Base de Datos (Opcional pero Recomendado)",
    seedingDesc: "Para asegurar que la aplicación tenga todos los datos iniciales necesarios (como roles de administrador, permisos, etc.), debes ejecutar el script de poblado de la base de datos.",
    runningTitle: "Ejecutando el Servidor",
    runningDesc1: "Una vez que tu archivo `.env` esté configurado, puedes iniciar el servidor de desarrollo.",
    runningDesc2: "Si todo está configurado correctamente, deberías ver un mensaje de confirmación en tu terminal. La API estará disponible en la URL definida por tu variable `PORT` (p. ej., `http://localhost:8000`).",
    verifyingTitle: "Verificando la Configuración",
    verifyingDesc1: "Para confirmar que el servidor está en ejecución y es accesible, puedes usar `curl` para acceder al endpoint de verificación de estado.",
    verifyingDesc2: "¡Ver esta respuesta significa que la configuración de tu backend está completa y fue exitosa!"
};

export const content = { en, es };

export const codeBlocks = {
    installation: `
# 1. Clone the repository from GitHub
git clone https://github.com/your-org/prixelart-backend.git
cd prixelart-backend

# 2. Install all the required dependencies
yarn install
`,
    envSetup: `
# 1. Copy the example environment file
cp .env.example .env

# 2. Open the .env file in your editor and fill in the values
`,
    envVariables: `
# --- Application Port ---
PORT=8000

# --- MongoDB Connection ---
# This should point to your local Docker container or MongoDB instance
MONGO_URI=mongodb://localhost:27017/prixelart_dev

# --- JWT Secrets ---
# Use the command below to generate strong, random secrets.
# On macOS/Linux: openssl rand -hex 32
JWT_SECRET=your_super_secret_jwt_key_for_users
ADMIN_JWT_SECRET=your_super_secret_jwt_key_for_admins

# --- Token Expiration Times ---
# Uses 'ms' library format (e.g., "2 days", "10h", "7d")
TOKEN_EXPIRE_TIME=4h
ADMIN_TOKEN_EXPIRE_TIME=4h

# --- Application URLs ---
# Used for CORS and generating links in emails.
# Should match the port your frontend is running on (e.g., 3000 for React, 5173 for Vite)
FRONT_END_URL=http://localhost:3000

# --- DigitalOcean Spaces Credentials (FOR LOCAL MINIO) ---
# These values are for connecting to your local MinIO container, NOT production.
PRIVATE_BUCKET_URL=localhost:9000
PUBLIC_BUCKET_URL=localhost:9000
DO_SPACES_REGION=us-east-1
PUBLIC_BUCKET_NAME=prixelart-public-dev
PRIVATE_BUCKET_NAME=prixelart-private-dev
DO_ACCESS_KEY=minioadmin
DO_ACCESS_SECRET=minioadmin
`,
    minioSetup: `
# Run this command in your terminal to start a MinIO container
docker run -d \\
  -p 9000:9000 \\
  -p 9001:9001 \\
  --name minio-dev \\
  -e "MINIO_ROOT_USER=minioadmin" \\
  -e "MINIO_ROOT_PASSWORD=minioadmin" \\
  minio/minio server /data --console-address ":9001"
`,
    seedDatabase: `
# This command populates your database with essential data like admin roles.
yarn db:seed
`,
    runServer: `
# Start the development server with hot-reloading
yarn dev
`,
    verifyServer: `
# In a new terminal, run this command:
curl http://localhost:8000/ping

# Expected output:
# pong desde Express!
`
};