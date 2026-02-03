import { pipeline } from "nodemailer/lib/xoauth2/index.js";
import { apiResponse, asyncHandler, VendorSale } from "../../salesControllers/allImports.js";

const fetchVendorSales = asyncHandler(async (request, response) => {
    const page = parseInt(request.query?.page) || 1;
    const limit = parseInt(request.query?.limit) || 10;
    const skip = (page - 1) * limit;

    const { product, projectName, vendorName } = request.query;

    const matchStage = {};

    if (product) {
        matchStage.product = product;
    }

    if (projectName) {
        matchStage.projectName = {
            $regex: `^${escapeRegex(projectName.toLowerCase())}`
        };
    }

    const pipeline = [
        {
            $match: matchStage
        },

        {
            $lookup: {
                from: "vendors",
                localField: "vendor",
                foreignField: "_id",
                as: "vendor"
            }
        },

        {
            $unwind: "$vendor"
        },

        ...(vendorName ? [{
            $match: {
                "vendor.VendorName": {
                    $regex: `${escapeRegex(vendorName.toLowerCase())}`
                }
            }
        }] : []),

        {
            $lookup: {
                from: "users",
                let: {userId: "$vendorSaleCreatedBy"},
                pipeline: [
                    {
                        $match: {
                            $expr: {$eq: ["$_id", "$$userId"]}
                        }
                    },

                    {
                        $project: {
                            fullname: 1,
                            phone: 1,
                            email: 1,
                            image: 1
                        }
                    }
                ],
                as: "saleCreatedBy"
            }
        },

        {
            $sort: {createdAt: -1}
        },

        {
            $skip: skip
        },

        {
            $limit: limit
        },
    ]

    const vendorSales = await VendorSale.aggregate(pipeline);

    const countPipeline = pipeline.filter(
        stage => !("$skip" in stage) && !("$limit" in stage)
    );

    const totalResult = await VendorSale.aggregate([
        ...countPipeline,
        { $count: "total" }
    ]);

    const totalVendorSales = totalResult[0]?.total || 0;

    return response.status(200).json(
        new apiResponse(
            200,
            {
                page,
                limit,
                totalPages: Math.ceil(totalVendorSales / limit),
                vendorSales
            },
            "Vendor sales fetched successfully"
        )
    );
});

export {fetchVendorSales}