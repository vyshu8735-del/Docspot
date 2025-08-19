// connectToDB.js
const mongoose = require('mongoose');

const connectToDB = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://vyshu8735:Vyshu%40123@cluster0.fdn7tnr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ Could not connect to MongoDB:', err.message);
    process.exit(1);
  }
};

module.exports = connectToDB;
