const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    const conn = await mongoose.connect(uri);
    console.log(`In-Memory MongoDB Connected for Leave Approval System at: ${uri}`);
  } catch (error) {
    console.error(`Error initializing DB:`, error);
    process.exit(1);
  }
};
module.exports = connectDB;
