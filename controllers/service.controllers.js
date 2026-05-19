const Provider = require("../models/service.schema");

const addUser = async (req, res) => {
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
};

const getAllProviders = async (req, res) => {
  try {
    const providers = await Provider.find();
    return res.status(200).json({ providers });
  } catch (error) {
    console.error("Error fetching providers:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getProviderById = async (req, res) => {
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
};

const updateUser = async (req, res) => {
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
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await Provider.findByIdAndDelete(id);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const verifyUser = async (req, res) => {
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
};

const getUserBySkill = async (req, res) => {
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
};

module.exports = {
  addUser,
  getAllProviders,
  getProviderById,
  updateUser,
  deleteUser,
  verifyUser,
  getUserBySkill,
};
