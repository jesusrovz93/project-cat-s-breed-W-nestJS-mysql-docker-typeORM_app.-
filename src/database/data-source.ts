import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Cat } from '../cats/entities/cat.entity';
import { Breed } from '../breeds/entities/breed.entity';

const port = Number(process.env.DB_PORT ?? '3308');

export default new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST ?? '127.0.0.1',
  port,
  username: process.env.DB_USER ?? 'nest_user',
  password: process.env.DB_PASSWORD ?? 'nest_password',
  database: process.env.DB_NAME ?? 'nest_db',
  entities: [Cat, Breed],
  migrations: ['src/database/migrations/*.ts'],
});
