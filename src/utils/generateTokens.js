// import { User } from "../models/user.model.js"

// const generateAccessToken = async (userId) => {
//     try {
//         const foundUser = await User.findById(userId);
//         const accessToken = await foundUser.generateAccessToken();
//         return accessToken;
//     } catch (error) {
//         console.log(`Error while generating access token ${error.message}`);
//     }
// };

// const generateRefreshToken = async (userId) => {
//     try {
//         const foundUser = await User.findById(userId);
//         const refreshToken = await foundUser.generateRefreshToken();
//         return refreshToken;
//     } catch (error) {
//         console.log(`Error while generating refresh token ${error.message}`);
//     }
// };

// export {generateAccessToken, generateRefreshToken};