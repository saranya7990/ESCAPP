const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcrypt');

const dbPath = path.resolve(__dirname, 'database', 'esc_portal.db');
const schemaPath = path.resolve(__dirname, 'database', 'schema.sql');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        db.exec(schema, async (err) => {
            if (err) {
                console.error("Error setting up DB schema", err.message);
                return;
            }
            
            // Seed default Admin
            db.get(`SELECT * FROM users WHERE email = ?`, ['admin@escportal.com'], async (err, row) => {
                if (!row) {
                    const hashedPassword = await bcrypt.hash('admin123', 10);
                    db.run(`INSERT INTO users (name, email, role, password) VALUES (?, ?, ?, ?)`, 
                        ['Admin User', 'admin@escportal.com', 'Admin', hashedPassword]);
                    console.log("Created default admin user: admin@escportal.com / admin123");
                }
            });
            // Seed Employee
            db.get(`SELECT * FROM users WHERE email = ?`, ['employee@escportal.com'], async (err, row) => {
                if (!row) {
                    const hashedPassword = await bcrypt.hash('password123', 10);
                    db.run(`INSERT INTO users (name, email, role, password) VALUES (?, ?, ?, ?)`, 
                        ['John Doe', 'employee@escportal.com', 'Employee', hashedPassword]);
                    console.log("Created default employee user: employee@escportal.com / password123");
                }
            });
            
        });
    }
});

// Promise wrappers for DB
const dbAsync = {
    get: (sql, params = []) => new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => err ? reject(err) : resolve(row));
    }),
    all: (sql, params = []) => new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
    }),
    run: (sql, params = []) => new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            err ? reject(err) : resolve(this);
        });
    })
};

module.exports = dbAsync;
