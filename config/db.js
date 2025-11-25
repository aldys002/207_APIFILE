const db = require('../models');

async function connectDatabase() {
    try{
        await db.sequelize.autenticate();
        console.log('Database connected successfully');

        await db.sequelize.sync({alter: true});
        console.log('Database Synchronized');
    }catch (err) {
        console.error('Database connection failed:', err.message);
        process.exit(1);
    }
    
}