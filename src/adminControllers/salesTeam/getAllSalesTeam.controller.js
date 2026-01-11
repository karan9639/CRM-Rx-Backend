import { User } from "../../models/user.model";
import { asyncHandler, apiError } from "../../utils/";

const getAllSalesTeam = asyncHandler(async (req, res) => {
  const queryParams = req.query;
  const filter = { role: "sales" };

  if (queryParams.fullname) {
    filter.fullname = {
      $regex: queryParams.fullname,
      $options: "i",
    };
  }

  if (queryParams.email) {
    filter.email = {
      $regex: queryParams.email,
      $options: "i",
    };
  }

  const page = Number(queryParams.page) || 1;
  const limit = Number(queryParams.limit) || 10;
  const skip = (page - 1) * limit;

  const getAllSalesTeam = await User.find(filter).skip(skip).limit(limit);
  const totalSalesMember = await User.countDocuments(filter);

  return res.status(200).json(
    new apiResponse(
      200,
      {
        getAllSalesTeam,
        page: page,
        limit: limit,
        skip: skip,
        totalSalesMember,
      },
      "All Sales Team fetched Successfully"
    )
  );
});

export { getAllSalesTeam };
