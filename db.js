const mongoose = require("mongoose");

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/ud5_biblioteca";

  try {
    await mongoose.connect(mongoUri);
    console.log("Conectado correctamente a MongoDB");
  } catch (error) {
    console.error("Error al conectar con MongoDB:", error.message);
    process.exit(1);
  }
}

module.exports = { connectDB };
