import { apiResponse, asyncHandler, CompanyVisit } from "../../salesControllers/allImports.js";

const search = asyncHandler(async (req, res) => {
  const { companyName, salesPersonName } = req.query;

  const pipeline = [];

  pipeline.push({
    $lookup: {
      from: "companies",
      let: { companyId: "$company" },
      pipeline: [
        {
          $match: {
            $expr: { $eq: ["$_id", "$$companyId"] }
          }
        },
        ...(companyName
          ? [
              {
                $match: {
                  companyName: { $regex: companyName, $options: "i" }
                }
              }
            ]
          : []),

          {
            $project: {
                quotations: 0,
            }
          }
      ],
      as: "companyDetails"
    }
  });

  pipeline.push({ $match: { companyDetails: { $ne: [] } } });
  pipeline.push({ $unwind: "$companyDetails" });

  pipeline.push({
    $lookup: {
      from: "users",
      let: { salesPersonId: "$salesPerson" },
      pipeline: [
        {
          $match: {
            $expr: { $eq: ["$_id", "$$salesPersonId"] }
          }
        },
        ...(salesPersonName
          ? [
              {
                $match: {
                  fullname: { $regex: salesPersonName, $options: "i" }
                }
              }
            ]
          : []),

          {
            $project: {
                password: 0,
                publicId: 0,
                __v: 0,
            }
          }
      ],
      as: "salesPersonDetails"
    }
  });

  pipeline.push({ $match: { salesPersonDetails: { $ne: [] } } });
  pipeline.push({ $unwind: "$salesPersonDetails" });

  pipeline.push({
    $project: {
      company: 0,
      salesPerson: 0,
      __v: 0
    }
  });

  const result = await CompanyVisit.aggregate(pipeline);

  return res.status(200).json(
    new apiResponse(200, result, "Fetched successfully")
  );
});

export { search };