import pino from 'pino';
import { Context, Next } from 'hono';
import env from '@/env';

const pinoLogger = pino({
  level: env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'hostname',
    },
  },
});

type Variables = {
  requestId: string;
  logger: pino.Logger;
};

export async function logger(c: Context<{ Variables: Variables }>, next: Next) {
  const reqLogger = pinoLogger.child({ requestId: c.var.requestId });

  c.set('logger', reqLogger);

  reqLogger.info({
    method: c.req.method,
    url: c.req.url,
    userAgent: c.req.header('user-agent'),
  }, 'Incoming request');

  await next();

  reqLogger.info({
    status: c.res.status,
  }, 'Request completed');
}