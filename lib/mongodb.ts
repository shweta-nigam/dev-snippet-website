import mongoose from "mongoose";

export default async function connectDB() {
  try {
    if (mongoose.connection.readyState >= 1) {
      return;
    }
//f MongoDB is already connected (or connecting), don't create another connection.

    await mongoose.connect(process.env.MONGODB_URI as string);

    console.log("DB connected successfully");
  } catch (error) {
    console.error("DB connection failed:", error);
    throw error;
  }
}


// note: readyState
// 0 = Disconnected
// 1 = Connected
// 2 = Connecting
// 3 = Disconnecting