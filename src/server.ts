import type { Server } from 'node:http';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

const MIN_PORT = 1;
const MAX_PORT = 65535;

/**
 * Resuelve el puerto del servidor a partir del entorno.
 *
 * Si PORT no está definido o no es un entero válido se usa el puerto por
 * defecto del contrato (3000), dejando traza en consola para diagnóstico.
 */
export const resolvePort = (
  rawPort: string | undefined = process.env.PORT,
): number => {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawPort);
  const isValidPort =
    Number.isInteger(parsedPort) &&
    parsedPort >= MIN_PORT &&
    parsedPort <= MAX_PORT;

  if (!isValidPort) {
    console.warn(
      `[server] PORT="${rawPort}" no es valido. Se usa el puerto ${DEFAULT_PORT}.`,
    );
    return DEFAULT_PORT;
  }

  return parsedPort;
};

/**
 * Arranca el servidor HTTP a partir de una instancia nueva de la app.
 *
 * Devuelve la instancia de Server para que el punto de entrada pueda
 * orquestar el cierre ordenado del proceso.
 */
export const startServer = (port: number = resolvePort()): Server => {
  const app = createApp();

  const server = app.listen(port, () => {
    console.log(
      `[server] API de productos escuchando en http://localhost:${port}`,
    );
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`[server] El puerto ${port} ya esta en uso.`);
    } else {
      console.error('[server] No se pudo iniciar el servidor HTTP:', error);
    }
    process.exitCode = 1;
  });

  return server;
};