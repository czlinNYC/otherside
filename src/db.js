// lib/db.js or utils/db.js

import knex from 'knex';
import knexConfig from '../knexfile.js'; // Note: Must include the file extension in ES Modules

// Initialize the Knex connection using the development configuration
const db = knex(knexConfig.development); 

// Export the initialized database connection object
export default db;