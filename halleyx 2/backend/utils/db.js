const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    console.log('Starting In-Memory MongoDB Server (Local DB not found)...');
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    
    const conn = await mongoose.connect(uri);
    console.log(`In-Memory MongoDB Connected at: ${uri}`);
  } catch (error) {
    console.error(`Error initializing DB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
