import { User, apiError, apiResponse, asyncHandler } from "../allImports.js";

const registerUser = asyncHandler(async (req, res) => {
  const { fullname, phone, email, password, role, location, confirmPassword } =
    req.body;

  if (
    [fullname, phone, email, password, role, location].some(
      (inputField) =>
        inputField === undefined || inputField.toString().trim() === ""
    )
  ) {
    throw new apiError(400, "All fields are required");
  }

  if (password !== confirmPassword) {
    throw new apiError(400, "Passwords don't match");
  }

  const foundUser = await User.findOne({ email: email });

  if (foundUser) {
    throw new apiError(409, "User with this email already exists");
  }

  const user = await User.create({
    fullname,
    phone,
    email,
    role,
    location,
    password,
  });

  return res
    .status(201)
    .json(new apiResponse(201, user, "User registered successfully"));
});

export { registerUser };
