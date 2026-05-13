const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

app.use(express.json());
app.use(morgan("dev"));

const port = process.env.PORT;
const dbUrl = process.env.MONGODB_URL;

const connectDB = async () => {
  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

const serviceSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  skillCategory: {
    type: String,
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    requred: true,
  },
  address: {
    type: String,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
});

const Provider = mongoose.model("Service", serviceSchema);

app.post("/new-profile", async (req, res) => {
  const {
    fullname,
    email,
    phoneNumber,
    skillCategory,
    gender,
    address,
    isVerified,
  } = req.body;
  try {
    if (!fullname || !email || !phoneNumber) {
      return res
        .status(400)
        .json({ message: "fullname, email, and phoneNumber are required" });
    }
    const existing = await Provider.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res
        .status(409)
        .json({ message: "Profile already exists with this email" });
    }

    const newProvider = new Provider({
      fullname,
      email,
      phoneNumber,
      skillCategory,
      gender,
      address,
    });

    await newProvider.save();
    return res.status(201).json({
      message: "Provider created successfully",
      provider: newProvider,
    });
  } catch (error) {
    console.error("Error creating provider:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/providers", async (req, res) => {
  try {
    const providers = await Provider.find();
    return res.status(200).json({ providers });
  } catch (error) {
    console.error("Error fetching providers:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/provider/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const provider = await Provider.findById(id);
    if (!provider) {
      return res.status(400).json({ message: "Provider not founc" });
    }
    return res.status(200).json({ provider });
  } catch (error) {
    console.error("Error fetching student:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.patch("/update-profile/:id", async (req, res) => {
  const { id } = req.params;
  const { fullname, email, phoneNumber, skillCategory, gender, address } =
    req.body;
  try {
    const updatedProfile = await Provider.findByIdAndUpdate(
      id,
      {
        fullname,
        email,
        phoneNumber,
        skillCategory,
        gender,
        address,
      },
      { new: true },
    );

    return res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    console.error("Error updating profile:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.delete("/delete-user/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Provider.findByIdAndDelete(id);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.patch("/provider/:id/verify", async (req, res) => {
  const { id } = req.params;
  try {
    const verifiedProvider = await Provider.findByIdAndUpdate(
      id,
      { isVerified: true },
      { new: true },
    );
    return res.status(200).json({ message: "Provider verified successfully" });
  } catch (error) {
    console.error("Error verifying provider:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/find-by-skill", async (req, res) => {
  const { skill } = req.query;
  try {
    const providers = await Provider.find({
      skillCategory: { $regex: skill, $options: "i" },
    });
    return res.status(200).json({ providers });
  } catch (error) {
    console.error("Error fetching user skill:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.use((req, res) => {
  return res.status(404).json({ message: "Route not found" });
});
app.use((req, res) => {
  console.error("unhandled error:", error);
  return res.status(500).json({ message: "internal server error" });
});
app.listen(port, () => {
  connectDB();
  console.log(`server is running on port ${port}`);
});
