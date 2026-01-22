// controllers/salesControllers/getAllSalesTeam.js
import {
  apiResponse,
  asyncHandler,
  User,
} from "../../../controllers/salesControllers/allImports.js";

const getAllSalesTeam = asyncHandler(async (req, res) => {
  const {
    page = "1",
    limit = "10",
    search,
    fullname,
    email,
    phone,
    location,
    isActive,
  } = req.query;

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const skip = (pageNum - 1) * limitNum;

  // const filter = { role: "sales" };

  if (isActive === "true") filter.isActive = true;
  if (isActive === "false") filter.isActive = false;

  const makeRegex = (v) => ({ $regex: String(v).trim(), $options: "i" });

  const andConditions = [];

  if (fullname) andConditions.push({ fullname: makeRegex(fullname) });
  if (email) andConditions.push({ email: makeRegex(email) });
  if (phone) andConditions.push({ phone: makeRegex(phone) });
  if (location) andConditions.push({ location: makeRegex(location) });

  if (search) {
    const r = makeRegex(search);
    andConditions.push({
      $or: [{ fullname: r }, { email: r }, { phone: r }, { location: r }],
    });
  }

  if (andConditions.length) filter.$and = andConditions;

  const [salesTeam, totalSalesMember] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    User.countDocuments(filter),
  ]);

  const totalPages =
    totalSalesMember === 0 ? 0 : Math.ceil(totalSalesMember / limitNum);

  return res.status(200).json(
    new apiResponse(
      200,
      {
        getAllSalesTeam: salesTeam,
        page: pageNum,
        limit: limitNum,
        skip,
        totalSalesMember,
        totalPages,
        hasPrevPage: pageNum > 1,
        hasNextPage: totalPages > 0 && pageNum < totalPages,
      },
      "All Sales Team fetched Successfully"
    )
  );
});

export { getAllSalesTeam };