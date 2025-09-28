//--- File: src/pages/Guides/GuideFileUploads.content.ts ---

// This file holds all the translatable content for the GuideFileUploads page.

const en = {
    // --- Dev Content ---
    dev: {
        title: "Advanced Guide: The File Upload and Processing Pipeline",
        description: "This guide provides a deep dive into the architecture of the file upload system, which uses a combination of TUS for resumable uploads, a private S3 bucket for secure staging, and a server-side processing hook to optimize and publish files to a public S3 bucket.",
        twoBucketStrategyTitle: "Key Architecture: The Two-Bucket Strategy",
        twoBucketStrategyDesc: "The entire pipeline is built on a two-bucket model:",
        privateBucketDesc: "<strong>Private Staging Bucket:</strong> All files are initially uploaded here. This bucket is not publicly accessible, ensuring original high-resolution files are never exposed.",
        publicBucketDesc: "<strong>Public Delivery Bucket:</strong> After server-side processing (e.g., image optimization), the final, web-ready file is moved here with public-read access and long-term caching headers.",
        pipelineDiagramTitle: "Pipeline Diagram",
        workflowStepsTitle: "Workflow Steps",
        step1Title: "Step 1: Client-Side Upload Initiation",
        step1Desc: "The client (e.g., a web browser) uses a TUS-compatible library to start the upload process. The most critical piece of information sent during this initiation is the `metadata`, specifically the `context` field.",
        tusEndpointLabel: "TUS Endpoint:",
        clientMetadataLabel: "Example Client Metadata:",
        step2Title: "Step 2: Initial Upload to Private Staging",
        step2Desc: "The TUS server receives the file in chunks and streams it directly to the private S3 bucket. The `onUploadCreate` hook appends the file's original extension to the TUS-generated ID to create the S3 object key. At this stage, the file is secure and not accessible to the public.",
        step3Title: "Step 3: Server-Side Post-Processing",
        step3Desc: "Once the final chunk is received, the `onUploadFinish` hook is triggered. This is where the core logic resides. The server inspects the `metadata.context` to determine the correct processing pipeline.",
        conditionalLogicAlert: "<strong>Conditional Logic is Key:</strong> If `context` is `artPieceImage`, the image is downloaded, optimized using the `sharp` library (converted to high-quality, low-size WebP), and prepared for the public bucket. For all other contexts, the file is simply copied.",
        serverLogicLabel: "Simplified Server Logic:",
        step4Title: "Step 4: Final URL Delivery to Client",
        step4Desc: "After the file is successfully placed in the public bucket, the server constructs its final, permanent public URL. This URL is sent back to the client in the response headers of the final TUS request.",
        criticalHeaderLabel: "Critical Header:",
        criticalHeaderDesc: "The client MUST be configured to read the `x-final-url` header to get the permanent URL. The exposed headers are configured via CORS on the server.",
        finalStepDesc: "The client then takes this final URL and includes it in the relevant form submission (e.g., creating an art piece, updating a profile picture)."
    },
    // --- Business Content ---
    business: {
        title: "Workflow: How Files and Images are Handled",
        description: "This guide explains the secure and efficient process the platform uses to handle all file uploads, from an artist's high-resolution artwork to a customer's profile picture. This automated system is designed to maximize security, performance, and reliability.",
        keyFeaturesTitle: "Key Features of Our System",
        feature1Title: "Enhanced Security",
        feature1Desc: "Original, high-resolution files uploaded by artists are stored in a private, secure vault and are never directly exposed on the internet. This protects the artist's original work.",
        feature2Title: "Automatic Web Optimization",
        feature2Desc: "When an artist uploads an artwork, our system automatically creates an optimized version specifically for web display. This makes the website load significantly faster for all visitors, improving their experience.",
        feature3Title: "Resumable Uploads",
        feature3Desc: "The upload process is designed to be robust. If an artist's internet connection is interrupted, they can resume the upload from where it left off without having to start all over again.",
        processTitle: "The Four-Step Process",
        processStep1Title: "1. Secure Upload",
        processStep1Desc: "An artist or user selects a file from their device. Our system receives it and immediately places it in a temporary, highly secure private storage area.",
        processStep2Title: "2. Smart Processing",
        processStep2Desc: "The system intelligently identifies the type of file. If it's a piece of artwork, it undergoes our optimization process to prepare it for fast web viewing. Other files, like documents or avatars, are prepared for secure storage.",
        processStep3Title: "3. Public Publishing",
        processStep3Desc: "The final, web-ready version of the file is moved to our public content library, which is a globally distributed network designed for fast and reliable delivery to visitors anywhere in the world.",
        processStep4Title: "4. Confirmation",
        processStep4Desc: "The system confirms that the file is published and provides the final link back to the application. This link is then associated with the correct artwork, profile, or order, completing the process."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Guía Avanzada: El Flujo de Carga y Procesamiento de Archivos",
        description: "Esta guía ofrece un análisis técnico detallado de la arquitectura del sistema de carga de archivos, que utiliza una combinación de TUS para cargas reanudables, un bucket S3 privado para un almacenamiento seguro intermedio (staging), y un hook de procesamiento en el servidor para optimizar y publicar archivos en un bucket S3 público.",
        twoBucketStrategyTitle: "Arquitectura Clave: La Estrategia de Dos Buckets",
        twoBucketStrategyDesc: "Todo el flujo se basa en un modelo de dos buckets:",
        privateBucketDesc: "<strong>Bucket Privado de Staging:</strong> Todos los archivos se suben inicialmente aquí. Este bucket no es accesible públicamente, asegurando que los archivos originales de alta resolución nunca queden expuestos.",
        publicBucketDesc: "<strong>Bucket Público de Entrega:</strong> Después del procesamiento en el servidor (p. ej., optimización de imágenes), el archivo final, listo para la web, se mueve aquí con acceso de lectura pública y cabeceras de caché de larga duración.",
        pipelineDiagramTitle: "Diagrama del Flujo",
        workflowStepsTitle: "Pasos del Flujo de Trabajo",
        step1Title: "Paso 1: Inicio de la Carga desde el Cliente",
        step1Desc: "El cliente (p. ej., un navegador web) utiliza una biblioteca compatible con TUS para iniciar el proceso de carga. La pieza de información más crítica enviada durante este inicio son los `metadata`, específicamente el campo `context`.",
        tusEndpointLabel: "Endpoint de TUS:",
        clientMetadataLabel: "Ejemplo de Metadata del Cliente:",
        step2Title: "Paso 2: Carga Inicial al Staging Privado",
        step2Desc: "El servidor TUS recibe el archivo en trozos (chunks) y lo transmite directamente al bucket S3 privado. El hook `onUploadCreate` anexa la extensión original del archivo al ID generado por TUS para crear la clave del objeto en S3. En esta etapa, el archivo está seguro y no es accesible al público.",
        step3Title: "Paso 3: Post-procesamiento en el Servidor",
        step3Desc: "Una vez que se recibe el último trozo, se dispara el hook `onUploadFinish`. Aquí reside la lógica principal. El servidor inspecciona el `metadata.context` para determinar el flujo de procesamiento correcto.",
        conditionalLogicAlert: "<strong>La Lógica Condicional es Clave:</strong> Si el `context` es `artPieceImage`, la imagen se descarga, se optimiza usando la librería `sharp` (convertida a WebP de alta calidad y bajo tamaño), y se prepara para el bucket público. Para todos los demás contextos, el archivo simplemente se copia.",
        serverLogicLabel: "Lógica Simplificada del Servidor:",
        step4Title: "Paso 4: Entrega de la URL Final al Cliente",
        step4Desc: "Después de que el archivo se coloca con éxito en el bucket público, el servidor construye su URL pública final y permanente. Esta URL se envía de vuelta al cliente en las cabeceras de la respuesta de la solicitud final de TUS.",
        criticalHeaderLabel: "Cabecera Crítica:",
        criticalHeaderDesc: "El cliente DEBE estar configurado para leer la cabecera `x-final-url` para obtener la URL permanente. Las cabeceras expuestas se configuran a través de CORS en el servidor.",
        finalStepDesc: "Luego, el cliente toma esta URL final y la incluye en el envío del formulario correspondiente (p. ej., al crear una pieza de arte, actualizar una foto de perfil)."
    },
    // --- Business Content ---
    business: {
        title: "Flujo de Trabajo: Cómo se Manejan los Archivos e Imágenes",
        description: "Esta guía explica el proceso seguro y eficiente que la plataforma utiliza para manejar todas las cargas de archivos, desde las obras de arte en alta resolución de un artista hasta la foto de perfil de un cliente. Este sistema automatizado está diseñado para maximizar la seguridad, el rendimiento y la fiabilidad.",
        keyFeaturesTitle: "Características Clave de Nuestro Sistema",
        feature1Title: "Seguridad Mejorada",
        feature1Desc: "Los archivos originales de alta resolución subidos por los artistas se almacenan en una bóveda privada y segura, y nunca se exponen directamente en internet. Esto protege la obra original del artista.",
        feature2Title: "Optimización Web Automática",
        feature2Desc: "Cuando un artista sube una obra de arte, nuestro sistema crea automáticamente una versión optimizada específicamente para su visualización en la web. Esto hace que el sitio web cargue significativamente más rápido para todos los visitantes, mejorando su experiencia.",
        feature3Title: "Cargas Reanudables",
        feature3Desc: "El proceso de carga está diseñado para ser robusto. Si la conexión a internet de un artista se interrumpe, puede reanudar la carga desde donde se quedó sin tener que empezar de nuevo.",
        processTitle: "El Proceso de Cuatro Pasos",
        processStep1Title: "1. Carga Segura",
        processStep1Desc: "Un artista o usuario selecciona un archivo de su dispositivo. Nuestro sistema lo recibe y lo coloca inmediatamente en un área de almacenamiento privada, temporal y altamente segura.",
        processStep2Title: "2. Procesamiento Inteligente",
        processStep2Desc: "El sistema identifica de forma inteligente el tipo de archivo. Si es una obra de arte, pasa por nuestro proceso de optimización para prepararla para una visualización web rápida. Otros archivos, como documentos o avatares, se preparan para un almacenamiento seguro.",
        processStep3Title: "3. Publicación",
        processStep3Desc: "La versión final del archivo, lista para la web, se traslada a nuestra biblioteca de contenido público, que es una red distribuida globalmente diseñada para una entrega rápida y fiable a visitantes de cualquier parte del mundo.",
        processStep4Title: "4. Confirmación",
        processStep4Desc: "El sistema confirma que el archivo está publicado y proporciona el enlace final de vuelta a la aplicación. Este enlace se asocia entonces con la obra de arte, el perfil o el pedido correcto, completando el proceso."
    }
};

export const content = { en, es };

export const codeBlocks = {
    tusClientMetadata: `
// Example using Uppy.js on the client-side
const uppy = new Uppy()
  .use(Tus, {
    endpoint: 'https://api.prixelart.com/files',
    withCredentials: true,
    chunkSize: 5 * 1024 * 1024, // 5 MB chunks
  });

uppy.on('file-added', (file) => {
  // Add metadata to tell the backend how to process this file
  uppy.setFileMeta(file.id, {
    context: 'artPieceImage', // This triggers the image processing flow
    // ... any other metadata
  });
});
`,
    onUploadFinishLogic: `
// Simplified logic from server.ts -> tusServer.onUploadFinish
async function onUploadFinish(req, upload) {
  const metadata = upload.metadata || {};
  const privateObjectKey = upload.id;
  
  // 1. Download the file from the private (staging) bucket
  const originalFileBuffer = await downloadFromPrivateBucket(privateObjectKey);

  let finalPublicUrl;
  let publicObjectKey;
  let processedBuffer;
  let contentType;

  // 2. Check the context to decide on the processing pipeline
  if (metadata.context === 'artPieceImage') {
    // ART PIPELINE: Process with Sharp
    processedBuffer = await sharp(originalFileBuffer)
      .webp({ quality: 50 })
      .toBuffer();
    
    publicObjectKey = \`arte_procesado/\${generateUniqueName()}.webp\`;
    contentType = 'image/webp';

  } else {
    // GENERAL PIPELINE: Direct Copy
    processedBuffer = originalFileBuffer;
    publicObjectKey = \`otros_archivos_publicos/\${privateObjectKey}\`;
    contentType = metadata.filetype || 'application/octet-stream';
  }

  // 3. Upload the (potentially processed) buffer to the public bucket
  await uploadToPublicBucket(publicObjectKey, processedBuffer, contentType);

  // 4. Construct the final public URL
  finalPublicUrl = \`https://<public-bucket-url>/\${publicObjectKey}\`;

  // 5. Return the URL to the client in a custom header
  return {
    headers: {
      'x-final-url': finalPublicUrl,
      // ... other required CORS headers
    }
  };
}
`,
    finalResponseHeader: `
HTTP/1.1 204 No Content
...
Access-Control-Expose-Headers: ...,x-final-url
x-final-url: https://prixelart-public.nyc3.digitaloceanspaces.com/arte_procesado/unique_name_123.webp
`,
    pipelineDiagram: `
[ Client ]
    │ 1. Uploads file with metadata (e.g., context: 'artPieceImage')
    ▼
[ TUS Server (/files) ] ◄── (Resumable Chunks)
    │ 2. Streams file to Private S3 Bucket (Staging Area)
    ▼
[ Private S3 Bucket ]
    │ 3. onUploadFinish hook is triggered
    ▼
[ Server-Side Processing ]
    │ 4a. IF Art -> Download, Optimize with Sharp (-> WebP), Generate new key
    │ 4b. IF Other -> Download, Keep original, Generate new key
    ▼
[ Public S3 Bucket ]
    │ 5. Uploads processed/original file with public-read ACL & cache headers
    ▼
[ TUS Server ]
    │ 6. Constructs final public URL
    ▼
[ Client ] ◄── 7. Receives final URL in 'x-final-url' header
`,
    tusEndpoint: `
POST /files
`
};