import db from '../db/database'; 
import bcrypt from 'bcryptjs'; 
import { createError, defineEventHandler, readBody } from 'h3'; 

export default defineEventHandler(async (event) => {
    const { email, password } = await readBody(event);

    if (!email || !password) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email and password are required for login.',
        });
    }

    try {
        // 1. Retrieve user data (including user_type and password_hash)
        const stmt = db.prepare('SELECT id, email, user_type, password_hash, first_name, last_name FROM users WHERE email = ?');
        const user = stmt.get(email);

        if (!user) {
            // General message for security
            throw createError({
                statusCode: 401,
                statusMessage: 'Invalid credentials.',
            });
        }
        
        // --- 2. CRITICAL: ENFORCE ADMIN-ONLY LOGIN ---
        // If the user is found but is a 'member', reject the login attempt.
        if (user.user_type !== "admin") {
            throw createError({
                statusCode: 403, // Forbidden
                statusMessage: 'Access denied: Only administrators can log in.',
            });
        }

        // 3. Compare the provided password with the stored hashed password
        if (!user.password_hash || !bcrypt.compareSync(password, user.password_hash)) {
            throw createError({
                statusCode: 401,
                statusMessage: 'Invalid credentials.',
            });
        }

        // 4. Successful Admin Login
        return {
            message: 'Login successful',
            user: {
                id: user.id,
                email: user.email,
                user_type: user.user_type,
                name: `${user.first_name} ${user.last_name}`,
            }
        };
    } catch (error) {
        if (error.statusCode) {
            throw error;
        }
        console.error('Database or login error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal server error during login.',
        });
    }
});