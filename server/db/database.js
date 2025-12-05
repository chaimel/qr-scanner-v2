import Database from 'better-sqlite3';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import bcrypt from 'bcryptjs';

// --- Configuration and Initialization ---

// 1. Define the directory where the database file will live.
const dbDir = join(process.cwd(), 'data');

// 2. Create the folder if it doesn't exist
if (!existsSync(dbDir)) {
    mkdirSync(dbDir, { recursive: true });
}

// 3. Define the full path to the SQLite database file
const dbPath = join(dbDir, 'app.db');

// 4. Initialize the database connection
const db = new Database(dbPath);

// --- Database Schema Setup (Run once on startup) ---

// 5. Create the Users table
const createUsersTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        prefix TEXT,
        first_name TEXT NOT NULL,
        middle_name TEXT,
        last_name TEXT NOT NULL,
        suffix TEXT,
        age INTEGER,
        sex TEXT CHECK(sex IN ('M', 'F')),
        address TEXT,
        religion TEXT,
        -- Using 'user_type' as requested, which defines access rights
        user_type TEXT NOT NULL CHECK(user_type IN ('admin', 'member')) DEFAULT 'member', 
        email TEXT UNIQUE NOT NULL,
        -- Renamed from 'password' to 'password_hash' and removed NOT NULL.
        -- Only 'admin' users will have a hash; 'member' users will have NULL here.
        password_hash TEXT 
    )
`);

// 6. Create the Events table
const createEventsTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        date TEXT NOT NULL,
        location TEXT
    )
`);

// 7. Create the Attendance (Junction) table
const createAttendanceTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        event_id INTEGER NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id),
        FOREIGN KEY(event_id) REFERENCES events(id),
        UNIQUE(user_id, event_id) -- Prevents duplicate check-ins for the same user/event
    )
`);

try {
    // Run all table creation statements
    createUsersTable.run();
    createEventsTable.run();
    createAttendanceTable.run();


    // 8. Default Admin Initialization (NEW LOGIC)
    // This runs only if the user doesn't exist.
    // ----------------------------------------------------
    const DEFAULT_ADMIN_EMAIL = 'admin@example.com';
    const DEFAULT_PASSWORD = 'password123'; // *** CRITICAL: REMEMBER TO CHANGE THIS DEFAULT PASSWORD! ***

    // Check if the default admin user already exists
    const adminCountStmt = db.prepare("SELECT COUNT(*) AS count FROM users WHERE email = ? AND user_type = 'admin'");
    const { count } = adminCountStmt.get(DEFAULT_ADMIN_EMAIL);
    if (count === 0) {
        // Hash the default password
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(DEFAULT_PASSWORD, salt);

        // Insert the default admin user
        const insertAdminStmt = db.prepare(`
            INSERT INTO users (first_name, last_name, email, password_hash, user_type)
            VALUES (?, ?, ?, ?, ?)
        `);
        
        insertAdminStmt.run(
            'System', 
            'Admin', 
            DEFAULT_ADMIN_EMAIL, 
            hash, 
            'admin'
        );

        console.log(`Default Admin created: Email: ${DEFAULT_ADMIN_EMAIL}, Password: ${DEFAULT_PASSWORD}`);
    } else {
        console.log(`Admin user with email ${DEFAULT_ADMIN_EMAIL} already exists. Skipping creation.`);
    }

    console.log('Database and all tables initialized successfully.');
} catch (error) {
    console.error('Error initializing database schema:', error);
    process.exit(1);
}


// Optional: Set some common performance/safety settings
db.pragma('journal_mode = WAL'); 
db.pragma('foreign_keys = ON'); 

// 8. Export the database instance for use in API routes
export default db;