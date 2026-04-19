// knexfile.js
require('dotenv').config();
console.log(process.env.DATABASE_URL, "------------------------BAM"
)
module.exports = {
    development: {
        client: 'pg',
        connection: process.env.DATABASE_URL,
        pool: {
            min: 2,
            max: 10,
        },
        ssl: { rejectUnauthorized: false },
        migrations: {
            directory: './db/migrations', // Optional: for database migrations
        },
        seeds: {
            directory: './db/seeds', // Optional: for seeding data
        },
    },
    // Add other environments (production, staging) as needed
};
// derp