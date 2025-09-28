const en = {
    // --- Dev Content ---
    dev: {
        title: "File Uploads (Tus.io & DO Spaces)",
        description: "Prixelart uses a robust, resumable, and scalable architecture for handling file uploads. This ensures a reliable experience for users uploading large files, such as high-resolution artwork, and optimizes storage and delivery.",
        
        techTitle: "Technologies Used",
        tech1Title: "Tus.io (@tus/server)",
        tech1Desc: "An open protocol for resumable file uploads. This allows clients to pause and resume uploads without starting over, which is critical for large files and unstable connections.",
        tech2Title: "DigitalOcean Spaces (@tus/s3-store)",
        tech2Desc: "An S3-compatible object storage service. We use two separate buckets to manage files securely and efficiently.",
        tech3Title: "Sharp",
        tech3Desc: "A high-performance Node.js image processing library. We use it to optimize artwork by converting it to modern, web-friendly formats like WebP.",

        flowTitle: "The Upload Flow",
        flowDesc: "The entire process is designed to be secure and efficient, separating the initial upload from the final public access and processing steps.",
        step1Title: "1. Client Upload",
        step1Desc: "The frontend client, using a Tus-compatible library, initiates an upload to the backend's `/files` endpoint, sending along crucial metadata (e.g., `context: 'artPieceImage'`).",
        step2Title: "2. Server Pre-processing (`onUploadCreate`)",
        step2Desc: "Before any data is stored, the Tus server triggers the `onUploadCreate` hook. This renames the file to a unique ID while preserving its original extension, preparing it for S3.",
        step3Title: "3. Secure Storage (Private Bucket)",
        step3Desc: "The Tus server, configured with `@tus/s3-store`, directly streams the file chunks to a private DigitalOcean Spaces bucket. The file is not publicly accessible at this stage.",
        step4Title: "4. Finalization Hook (`onUploadFinish`)",
        step4Desc: "Once the Tus server confirms the upload is 100% complete, it triggers our custom `onUploadFinish` hook on the backend.",
        step5Title: "5. Processing & Optimization (Optional)",
        step5Desc: "Inside the hook, the server retrieves the file from the private bucket. If the metadata indicates it's an art piece, it's processed with Sharp for optimization (converted to WebP).",
        step6Title: "6. Public Storage & Caching",
        step6Desc: "The final file (processed or original) is uploaded to a separate, public DigitalOcean Spaces bucket with a `public-read` ACL and long-term caching headers (`Cache-Control`).",
        twoBucketNote: "This two-bucket approach is a key security feature. It ensures that incomplete or unprocessed files are never exposed to the public internet.",
        
        clientIntegrationTitle: "Client-Side Integration",
        clientIntegrationDesc1: "The backend relies on metadata sent by the client to determine how to handle a file. The `context` metadata property is particularly important for triggering the image processing workflow.",
        clientIntegrationDesc2: "Here's an example of how a client using Uppy might configure this:",

        implDetailsTitle: "Implementation Details",
        implDetailsDesc: "The core of this logic resides in the Tus server hooks within `server.ts`. The `onUploadCreate` hook prepares the file name, and the `onUploadFinish` hook orchestrates the post-upload processing and transfer.",
        
        considerationsTitle: "Key Considerations & Cleanup",
        cleanupTitle: "Private Bucket Cleanup",
        cleanupDesc: "The current implementation <strong>does not</strong> automatically delete the original file from the private bucket after it has been processed and moved to the public bucket. This is a crucial operational detail. A cleanup mechanism (e.g., a scheduled cron job or a lifecycle policy on the bucket itself) should be implemented to manage storage costs and prevent accumulation of unprocessed files."
    }
};

const es = {
    // --- Dev Content ---
    dev: {
        title: "Carga de Archivos (Tus.io & DO Spaces)",
        description: "Prixelart utiliza una arquitectura robusta, reanudable y escalable para gestionar la carga de archivos. Esto asegura una experiencia fiable para los usuarios que suben archivos grandes, como obras de arte en alta resolución, y optimiza el almacenamiento y la entrega.",
        
        techTitle: "Tecnologías Utilizadas",
        tech1Title: "Tus.io (@tus/server)",
        tech1Desc: "Un protocolo abierto para cargas de archivos reanudables. Permite a los clientes pausar y reanudar las cargas sin empezar de nuevo, lo cual es crítico para archivos grandes y conexiones inestables.",
        tech2Title: "DigitalOcean Spaces (@tus/s3-store)",
        tech2Desc: "Un servicio de almacenamiento de objetos compatible con S3. Usamos dos buckets separados para gestionar los archivos de forma segura y eficiente.",
        tech3Title: "Sharp",
        tech3Desc: "Una librería de procesamiento de imágenes de alto rendimiento para Node.js. La usamos para optimizar las obras de arte convirtiéndolas a formatos modernos y amigables para la web como WebP.",

        flowTitle: "El Flujo de Carga",
        flowDesc: "Todo el proceso está diseñado para ser seguro y eficiente, separando la carga inicial del acceso público final y los pasos de procesamiento.",
        step1Title: "1. Carga del Cliente",
        step1Desc: "El cliente frontend, usando una librería compatible con Tus, inicia una carga al endpoint `/files` del backend, enviando metadatos cruciales (p. ej., `context: 'artPieceImage'`).",
        step2Title: "2. Pre-procesamiento en el Servidor (`onUploadCreate`)",
        step2Desc: "Antes de que se almacene cualquier dato, el servidor Tus dispara el hook `onUploadCreate`. Este renombra el archivo a un ID único mientras preserva su extensión original, preparándolo para S3.",
        step3Title: "3. Almacenamiento Seguro (Bucket Privado)",
        step3Desc: "El servidor Tus, configurado con `@tus/s3-store`, transmite directamente los trozos del archivo a un bucket privado de DigitalOcean Spaces. El archivo no es accesible públicamente en esta etapa.",
        step4Title: "4. Hook de Finalización (`onUploadFinish`)",
        step4Desc: "Una vez que el servidor Tus confirma que la carga está 100% completa, dispara nuestro hook personalizado `onUploadFinish` en el backend.",
        step5Title: "5. Procesamiento y Optimización (Opcional)",
        step5Desc: "Dentro del hook, el servidor recupera el archivo del bucket privado. Si los metadatos indican que es una pieza de arte, se procesa con Sharp para su optimización (convertido a WebP).",
        step6Title: "6. Almacenamiento Público y Caché",
        step6Desc: "El archivo final (procesado u original) se sube a un bucket público separado de DigitalOcean Spaces con un ACL de `public-read` y cabeceras de caché a largo plazo (`Cache-Control`).",
        twoBucketNote: "Este enfoque de dos buckets es una característica de seguridad clave. Asegura que los archivos incompletos o sin procesar nunca se expongan a la internet pública.",
        
        clientIntegrationTitle: "Integración del Lado del Cliente",
        clientIntegrationDesc1: "El backend depende de los metadatos enviados por el cliente para determinar cómo manejar un archivo. La propiedad `context` en los metadatos es particularmente importante para activar el flujo de trabajo de procesamiento de imágenes.",
        clientIntegrationDesc2: "Aquí hay un ejemplo de cómo un cliente usando Uppy podría configurar esto:",

        implDetailsTitle: "Detalles de Implementación",
        implDetailsDesc: "El núcleo de esta lógica reside en los hooks del servidor Tus dentro de `server.ts`. El hook `onUploadCreate` prepara el nombre del archivo, y el hook `onUploadFinish` orquesta el procesamiento y la transferencia post-carga.",
        
        considerationsTitle: "Consideraciones Clave y Limpieza",
        cleanupTitle: "Limpieza del Bucket Privado",
        cleanupDesc: "La implementación actual <strong>no</strong> elimina automáticamente el archivo original del bucket privado después de que ha sido procesado y movido al bucket público. Este es un detalle operativo crucial. Se debe implementar un mecanismo de limpieza (p. ej., un cron job programado o una política de ciclo de vida en el propio bucket) para gestionar los costos de almacenamiento y prevenir la acumulación de archivos sin procesar."
    }
};

export const content = { en, es };

export const codeBlocks = {
    onUploadFinishExample: `
// --- File: server.ts (TusServer configuration) ---

const tusServer = new Server({
  path: tusFilesPath,
  datastore: new S3Store(/* ... S3 options */),
  
  // This hook runs BEFORE the upload starts streaming to S3.
  async onUploadCreate(req, upload) {
    const originalFilename = upload.metadata?.filename || \`file-\${Date.now()}\`;
    const extension = pathNode.extname(originalFilename);
    // Append the original extension to the unique ID for the S3 key.
    upload.id = \`\${upload.id}\${extension}\`;
    return upload;
  },

  // This hook runs AFTER the upload is 100% complete in the private bucket.
  async onUploadFinish(req, upload) {
    const metadata = upload.metadata || {};
    const objectKeyInPrivateBucket = upload.id;
    
    // 1. Differentiate upload type using metadata from the client
    const isArtUpload = metadata.context === "artPieceImage";
    let finalUrlToClient: string;

    try {
      // 2. Retrieve the fully uploaded file from the PRIVATE bucket
      const getObjectResult = await genericS3Client.send(
        new GetObjectCommand({
          Bucket: privateBucketName,
          Key: objectKeyInPrivateBucket,
        })
      );
      const originalBuffer = await streamToBuffer(getObjectResult.Body as Readable);

      // --- Caching Headers for CDN/Browser ---
      const oneYearInSeconds = 31536000;
      const cacheControlHeader = \`public, max-age=\${oneYearInSeconds}, immutable\`;

      // 3. Handle Art Uploads (Processing & Optimization)
      if (isArtUpload) {
        const processedImageBuffer = await sharp(originalBuffer)
          .webp({ quality: 50 }) // Optimize and convert to WebP
          .toBuffer();
        
        const originalFileNameNoExt = pathNode.basename(
          objectKeyInPrivateBucket,
          pathNode.extname(objectKeyInPrivateBucket)
        );
        const publicArtObjectKey = \`arte_procesado/\${originalFileNameNoExt}_q50_\${Date.now()}.webp\`;

        // 4. Upload the PROCESSED file to the PUBLIC bucket
        await genericS3Client.send(new PutObjectCommand({
          Bucket: publicBucketName,
          Key: publicArtObjectKey,
          Body: processedImageBuffer,
          ACL: "public-read",
          ContentType: "image/webp",
          CacheControl: cacheControlHeader,
        }));
        finalUrlToClient = \`https://\${publicBucketName}.\${doSpacesEndpoint}/\${publicArtObjectKey}\`;
      
      // 5. Handle all other file types (Direct Copy)
      } else {
        const publicObjectKey = \`otros_archivos_publicos/\${objectKeyInPrivateBucket}\`;
        
        // 4. Upload the ORIGINAL file to the PUBLIC bucket
        await genericS3Client.send(new PutObjectCommand({
          Bucket: publicBucketName,
          Key: publicObjectKey,
          Body: originalBuffer,
          ACL: "public-read",
          ContentType: metadata.filetype || "application/octet-stream",
          CacheControl: cacheControlHeader,
        }));
        finalUrlToClient = \`https://\${publicBucketName}.\${doSpacesEndpoint}/\${publicObjectKey}\`;
      }
    } catch (error: any) {
      console.error(\`[onUploadFinish] Error processing upload \${upload.id}:\`, error);
      return { status_code: 500, body: 'Server error during upload finalization.' };
    }

    // 6. Return the final public URL to the client via a custom header
    return {
      headers: { 
        "x-final-url": finalUrlToClient,
        "Access-Control-Expose-Headers": TUS_EXPOSED_HEADERS_STRING, // Ensure client can read it
      },
    };
  },
});
`,
    clientSideExample: `
import Tus from '@uppy/tus';
import Uppy from '@uppy/core';

const uppy = new Uppy()
  .use(Tus, {
    endpoint: 'https://api.prixelart.com/files',
    withCredentials: true,
    chunkSize: 5 * 1024 * 1024, // 5MB chunks
  });

uppy.on('file-added', (file) => {
  // Add metadata to tell the backend how to process this file
  uppy.setFileMeta(file.id, {
    context: 'artPieceImage', // This triggers the image processing flow
    // ... any other metadata
  });
});
`
};