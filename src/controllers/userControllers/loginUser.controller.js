import { generateRefreshToken } from "../../utils/generateTokens.js";
import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const loginUser = asyncHandler(async (request, response) => {
    const {email, password} = request.body;

    if(!email){
        throw new apiError(400, "Email is required")
    }

    if(!password){
        throw new apiError(400, "Password is required")
    }

    const foundUser = await User.findOne({email}).select("+password");

    if(!foundUser){
        throw new apiError(404, "User with this email does not exists")
    }

    const isPasswordValid = await foundUser.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new apiError(401, "Incorrect password")
    }

    const token = await generateRefreshToken(foundUser._id);
    foundUser.refreshToken = token;
    foundUser.save({validateBeforeSave: false});

    return response.status(200)
    .json(
        new apiResponse(200, foundUser, "Loggedin successfully")
    )

});

export {loginUser}