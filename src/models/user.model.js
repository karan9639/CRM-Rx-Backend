import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    fullname: {
        type: String,
        trim: true,
        required: true,
    },

    phone: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        lowercase: true,
        trim: true,
        required: true,
    },

    password: {
        type: String,
        required: true,
        select: false,
    },

    role: {
        type: String,
        required: true,
    },

    location: {
        type: String,
    },

    isActive: {
        type: Boolean,
        default: true,
    },
}, {timestamps: true});

userSchema.index({email: 1}, {unique: true});
userSchema.index({ role: 1 });
userSchema.index({ location: 1 });
userSchema.index({role: 1, location: 1});
userSchema.index({ createdAt: -1 });

export const User = mongoose.model("User", userSchema);