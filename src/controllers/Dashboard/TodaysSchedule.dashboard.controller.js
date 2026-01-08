import { CompanyVisit } from "../../models/companyVisit.model.js";
import { apiError, apiResponse, asyncHandler } from "../allImports.js";

const todaysSchedule = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const dateFilter = {
    createdAt: {
      $gte: today,
      $lt: tomorrow,
    },
  };

  const progress = await CompanyVisit.find({ status: "IN_PROGRESS" });
  console.log(progress);

  const [todaysVisits, COMPLETED, IN_PROGRESS, PENDING, myVisits] =
    await Promise.all([
      CompanyVisit.find(dateFilter),
      CompanyVisit.find({ ...dateFilter, status: "COMPLETED" }),
      CompanyVisit.find({ ...dateFilter, status: "IN_PROGRESS" }),
      CompanyVisit.find({ ...dateFilter, status: "PENDING" }),
      CompanyVisit.find({ ...dateFilter, user: req.user?._id }),
    ]);

  res.status(200).json(
    new apiResponse(
      200,
      {
        todaysVisits: todaysVisits.length,
        COMPLETED: COMPLETED.length,
        IN_PROGRESS: IN_PROGRESS.length,
        PENDING: PENDING.length,
        myVisits: myVisits.length,
      },
      "Today's Schedule fetched successfully"
    )
  );
});

export { todaysSchedule };
