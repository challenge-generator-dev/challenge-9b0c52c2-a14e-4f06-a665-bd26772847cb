import { startServer } from './server';

/**
 * Punto de entrada del proceso.
 *
 * Inicia el servidor HTTP y registra el cierre ordenado ante señales del
 * sistema operativo para no cortar requests en curso durante despliegues.
 */
const server = startServer();

let isShuttingDown = false;

const shutdown = (signal: NodeJS.Signals): void => {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  console.log(`[main] Senal ${signal} recibida. Cerrando el servidor HTTP...`);

  server.close((error?: Error) => {
    if (error) {
      console.error('[main] Error al cerrar el servidor HTTP:', error);
      process.exitCode = 1;
      return;
    }

    console.log('[main] Servidor HTTP cerrado correctamente.');
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);