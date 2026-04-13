const { Pool } = require("pg");
const DB_PASSWORD = process.env.DATABASE_PASSWORD || "pwd";

// all of following values should be set in .env file, we're reading here for simplicity.

module.exports = new Pool({
    host: "localhost",
    user: "xsupremeyx",
    database: "top_users",
    password: DB_PASSWORD,
    port: 5432,
})

// or connection url

// module.exports = new Pool({
//     connectionString: "postgresql://xsupremeyx:pwd@localhost:5432/postgres"
// })