import { createServer } from 'http';
import { registerGlobalContainer } from './infra/di/register-global-container.js';
import { DICheckController, RegistrationController, UsersController } from "./http/index.js"

const hostname = '127.0.0.1';
const port = 3000;

export const container = registerGlobalContainer();

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? `${hostname}:${port}`}`);

  // Executa o caso de uso real
  if (req.method === 'GET' && url.pathname === '/users') {
    UsersController(res, container)
    return;
  }

  // Verifica singleton/resolve usando Logger, Repository e UseCase
  if (req.method === 'GET' && url.pathname === '/di-check') {
    DICheckController(res, container)
    return;
  }

  // Mostrar todas as classes registradas no container
  if (req.method === 'GET' && url.pathname === '/di-registrations') {
    RegistrationController(res, container);
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('OK\n');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log(`Users: http://${hostname}:${port}/users`);
  console.log(`DI check: http://${hostname}:${port}/di-check`);
  console.log(`Registrations: http://${hostname}:${port}/di-registrations`)
});