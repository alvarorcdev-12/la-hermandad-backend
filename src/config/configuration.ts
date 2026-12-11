export function validateEnvironment(environment: Record<string, unknown>) {
  if (environment.STAGE !== 'dev' && environment.STAGE !== 'prod') {
    throw new Error('STAGE es obligatorio y debe ser "dev" o "prod".');
  }

  return environment;
}

export default () => ({
  stage: process.env.STAGE,
  port: parseInt(process.env.PORT || process.env.APP_PORT || '3000', 10),
  appName: process.env.APP_NAME || 'la-hermandad-backend',
  api: {
    prefix: process.env.API_PREFIX || 'api',
  },
  swagger: {
    enabled:
      process.env.STAGE === 'dev' && process.env.SWAGGER_ENABLED === 'true',
    serverUrl: process.env.SWAGGER_SERVER_URL,
  },
  posPin: {
    encryptionKey: process.env.POS_PIN_ENCRYPTION_KEY,
    lookupKey: process.env.POS_PIN_LOOKUP_KEY,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
  },
  cors: {
    origins: (process.env.CORS_ORIGINS ?? '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
  },
});
