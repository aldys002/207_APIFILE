const express = require('express');
const connectDatabase = require('./config/db');
const apiRoute = require('./routes/api');

const app = express();
const PORT = 3000;

// ⚠️ PENTING: jangan taruh express.json sebelum route multer
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));

// PASANG ROUTE TERLEBIH DULU (multer akan membaca multipart-form-data)
app.use('/api', apiRoute);

// Setelah multer → baru pasang body parser biasa
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

async function startServer() {
    await connectDatabase();
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer();
