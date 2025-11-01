import 'dotenv/config'; // <--- ESTA LÍNEA ES CLAVE
import { defineConfig } from '@prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL!, // <--- se lee del archivo .env
  },
});
