const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDB() {
    try {
        // First connect without database selected to create it if it doesn't exist
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        const dbName = process.env.DB_NAME || 'securepay_db';
        console.log(`Creating database ${dbName} if not exists...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
        console.log('Database ensured.');
        
        // Connect to the specific database
        await connection.changeUser({ database: dbName });

        // Create Tables
        console.log('Creating tables...');
        
        await connection.query(`
            CREATE TABLE IF NOT EXISTS Users (
                user_id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS Products (
                product_id INT AUTO_INCREMENT PRIMARY KEY,
                product_name VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                image VARCHAR(255)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS Orders (
                order_id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                total_amount DECIMAL(10, 2) NOT NULL,
                order_status VARCHAR(50) DEFAULT 'Pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES Users(user_id)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS Transactions (
                transaction_id INT AUTO_INCREMENT PRIMARY KEY,
                order_id INT,
                payment_token VARCHAR(255) NOT NULL,
                amount DECIMAL(10, 2) NOT NULL,
                fraud_flag BOOLEAN DEFAULT FALSE,
                payment_status VARCHAR(50) DEFAULT 'Pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (order_id) REFERENCES Orders(order_id)
            )
        `);

        // Insert initial products if empty
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM Products');
        if (rows[0].count === 0) {
            console.log('Inserting default products...');
            await connection.query(`
                INSERT INTO Products (product_name, price, image) VALUES 
                ('Smartphone', 20000.00, 'https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&q=80&w=400'),
                ('Wireless Headphones', 5000.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400'),
                ('Laptop', 70000.00, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400')
            `);
        } else {
            console.log('Producs already exist.');
        }

        // Insert a dummy user for simple tracking
         const [userRows] = await connection.query('SELECT COUNT(*) as count FROM Users');
         if(userRows[0].count === 0) {
            console.log('Inserting default user...');
             await connection.query(`
                INSERT INTO Users (name, email, password) VALUES 
                ('Test User', 'test@example.com', 'password123')
            `);
         }

        console.log('Database initialization complete!');
        await connection.end();

    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initDB();
