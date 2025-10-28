import 'express-async-errors';
import express from 'express';
import http from 'http';
import routes from './routes';
import { env } from './config/env';
import { applySecurityMiddlewares } from './middlewares/security';
import { connectToDatabase } from './config/db';
import { initSocketIo } from './sockets';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

async function bootstrap() {
  const app = express();
  applySecurityMiddlewares(app);

  app.use('/api', routes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  const server = http.createServer(app);
  initSocketIo(server);

  await connectToDatabase();

  server.listen(env.PORT, () => {
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
}

bootstrap();
