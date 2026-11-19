import { config } from './config';

import { Pool } from 'pg';

const pool = new Pool({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.name,
  port: config.db.port,
});

export = pool;
