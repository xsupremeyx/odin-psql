const { Pool } = require("pg");

// all of following values should be set in .env file, we're reading here for simplicity.

module.exports = new Pool({
    host: process.env.DATABASE_HOST || "localhost",
    user: process.env.DATABASE_USER || "postgres",
    database: process.env.DATABASE_NAME || "top_users",
    password: process.env.DATABASE_PASSWORD || "pwd",
    port: process.env.DATABASE_PORT || 5432,
})
