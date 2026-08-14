const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

const interviewRouter = express.Router();

/**
 * @route POST /api/interview/
 * @description Generate a new AI interview report.
 * @access Private
 */
interviewRouter.post(
    "/",
    authMiddleware.authUser,
    upload.single("resume"),
    interviewController.generateInterViewReportController
);

/**
 * @route GET /api/interview/
 * @description Get all interview reports of logged-in user.
 * @access Private
 */
interviewRouter.get(
    "/",
    authMiddleware.authUser,
    interviewController.getAllInterviewReportsController
);

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get a specific interview report.
 * @access Private
 */
interviewRouter.get(
    "/report/:interviewId",
    authMiddleware.authUser,
    interviewController.getInterviewReportByIdController
);

/**
 * @route DELETE /api/interview/:interviewId
 * @description Delete an interview report.
 * @access Private
 */
interviewRouter.delete(
    "/:interviewId",
    authMiddleware.authUser,
    interviewController.deleteInterviewReportController
);

module.exports = interviewRouter;