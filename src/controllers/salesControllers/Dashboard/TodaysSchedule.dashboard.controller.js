// import { CompanyVisit } from "../../../models/companyVisit.model.js";
import { apiResponse, asyncHandler, CompanyVisit } from "../allImports.js";

const todaysSchedule = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const result = await CompanyVisit.aggregate([
    {
      $match: {
        createdAt: { $gte: today, $lt: tomorrow },
      },
    },
    {
      $facet: {
        todaysVisit: [],
        // COMPLETED: [{ $match: { status: "COMPLETED" } }],
        // IN_PROGRESS: [{ $match: { status: "IN_PROGRESS" } }],
        // PENDING: [{ $match: { status: "PENDING" } }],
        myVisits: [{ $match: { user: req.user?._id } }],
      },
    },
  ]);

  const { todaysVisits, COMPLETED, IN_PROGRESS, PENDING, myVisits } = result[0];

  res.status(200).json(
    new apiResponse(
      200,
      {
        todaysVisits:
          todaysVisits.length === 0
            ? "No visit for today"
            : todaysVisits.length,

        COMPLETED:
          COMPLETED.length === 0
            ? "No completed Task for today"
            : COMPLETED.length,

        IN_PROGRESS:
          IN_PROGRESS.length === 0
            ? "No inProgress task for today"
            : IN_PROGRESS.length,

        PENDING:
          PENDING.length === 0 ? "No Pending visit for today" : PENDING.length,

        myVisits:
          myVisits.length === 0 ? "No visit for you today" : myVisits.length,
      },
      "Today's Schedule fetched successfully"
    )
  );
});

export { todaysSchedule };

// const dateFilter = {
//   createdAt: {
//     $gte: today,
//     $lt: tomorrow,
//   },
// };
// const progress = await CompanyVisit.find({ status: "IN_PROGRESS" });
// console.log(progress);

// const [todaysVisits, COMPLETED, IN_PROGRESS, PENDING, myVisits] =
//   await Promise.all([
//     CompanyVisit.find(dateFilter),
//     CompanyVisit.find({ ...dateFilter, status: "COMPLETED" }),
//     CompanyVisit.find({ ...dateFilter, status: "IN_PROGRESS" }),
//     CompanyVisit.find({ ...dateFilter, status: "PENDING" }),
//     CompanyVisit.find({ ...dateFilter, user: req.user?._id }),
//   ]);
