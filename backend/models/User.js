import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  birthdate: { type: Date, required: true },
  age: { type: Number, required: false },
  role: { type: String, enum: ["admin", "employee", "client"], required: true },
  profileImage: { type: String },

  visible: { type: Boolean, default: true }, // 👈 soft delete flag

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);
export default User;
