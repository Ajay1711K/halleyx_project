const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const app = require('./app');
const seedData = require('./utils/seedData');

const PORT = process.env.PORT || 3000;

async function startDemo() {
    console.log('Starting Leave Approval Automation System in Demo Mode...');
    try {
        // Start MongoDB Memory Server
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        
        console.log(`Connecting to In-Memory MongoDB at ${uri}...`);
        await mongoose.connect(uri);
        console.log('Connected to MongoDB successfully.');
        
        // Seed Database
        await seedData();
        
        // Start Server
        app.listen(PORT, () => {
            console.log(`=========================================`);
            console.log(`🚀 Demo Server running on http://localhost:${PORT}`);
            console.log(`=========================================`);
        });

    } catch (error) {
        console.error('Error starting demo server:', error);
        process.exit(1);
    }
}

startDemo();
