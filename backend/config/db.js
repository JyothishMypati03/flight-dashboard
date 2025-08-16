const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root', 
    password: 'Jyothish@soft1', 
    database: 'flight_dashboard'
});

module.exports = pool;