import User from "../models/userModel.js";
import cloudinary from "../config/cloudinary.js";

// GET ALL USERS
export const getUsers = async (req, res) => {
    const users = await User.find().select("-password");
    res.json(users);
};

// GET SINGLE USER
export const getUser = async (req, res) => {
    const user = await User.findById(req.params.id).select("-password");
    res.json(user);
};

// UPDATE USER
export const updateUser = async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(user);
};

// DELETE USER
export const deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
};

// UPLOAD PROFILE IMAGE
export const uploadProfile = async (req, res) => {
    const file = req.file;

    const result = await cloudinary.uploader.upload_stream(
        { resource_type: "image" },
        async (error, result) => {
            if (error) return res.status(500).json(error);

            const user = await User.findByIdAndUpdate(
                req.user,
                { profileImage: result.secure_url },
                { new: true }
            );

            res.json(user);
        }
    );

    result.end(file.buffer);
};