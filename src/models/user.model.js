import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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
        lowercase: true,
        enum: ["sales", "admin"],
    },

    location: {
        type: String,
    },

    isActive: {
        type: Boolean,
        default: true,
    },

    image: {
        type: String,
        required: false,
        trim: true,
        default: null,
    },
     publicId: {
        type: String,
     },
    refreshToken: {
        type: String,
        select: false,
    }
}, {timestamps: true});

userSchema.index({email: 1}, {unique: true});
userSchema.index({ phone: 1 }, { unique: true });
userSchema.index({ role: 1 });
userSchema.index({ location: 1 });
userSchema.index({role: 1, location: 1});
userSchema.index({ createdAt: -1 });

userSchema.set("toJSON", {
  transform(doc, ret) {
    delete ret.password;
    delete ret.refreshToken;
    delete ret.__v;
    return ret;
  },
});

userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        return next;
    }

    this.password = await bcrypt.hash(this.password, 12);
    return next;
});

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = async function(){
    const accessToken =  jwt.sign(
        {
            _id: this._id,
            email: this.email,
            role: this.role,
        },

        process.env.ACCESS_TOKEN_SECRET,

        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
        }
    )

    return accessToken;
};

userSchema.methods.generateRefreshToken = async function(){
    const refreshToken =  jwt.sign(
        {
            _id: this._id
        }, 

        process.env.REFRESH_TOKEN_SECRET, 

        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );

    return refreshToken;
};

export const User = mongoose.model("User", userSchema);