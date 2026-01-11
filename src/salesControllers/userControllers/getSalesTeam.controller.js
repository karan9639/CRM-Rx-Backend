import { apiError, apiResponse, asyncHandler, User } from "../allImports.js";

const getSalesTeam = asyncHandler(async (req, res) => {
  const salesTeam = await User.aggregate([
    {
      $match: {
        role: "sales"
      }
    },

    {
      $project: {
        password: 0,
        updatedAt: 0,
        publicId: 0,
        __v: 0
      }
    }
  ]);

  if (!salesTeam) {
    throw new apiError(404, "No user found");
  }
  return res
    .status(200)
    .json(new apiResponse(200, {salesTeam, totalUsers: salesTeam.length}, "Sales team fetched Successfully"));
});

export { getSalesTeam };
