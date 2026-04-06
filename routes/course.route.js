import express from "express";
import { isAuthenticated, optionalAuth, restrictTo } from "../middleware/auth.middleware.js";
import {
  createNewCourse,
  searchCourses,
  getPublishedCourses,
  getMyCreatedCourses,
  updateCourseDetails,
  getCourseDetails,
  addLectureToCourse,
  getCourseLectures,
} from "../controllers/course.controller.js";
import upload from "../utils/multer.js";

const router = express.Router();

// Public routes
router.get("/published", getPublishedCourses);
router.get("/search", searchCourses);

// Public — anyone can view course details and lecture list
// optionalAuth sets req.id if logged in, so lectures can check enrollment
router.get("/c/:courseId", optionalAuth, getCourseDetails);
router.get("/c/:courseId/lectures", optionalAuth, getCourseLectures);

// Protected routes (everything below requires login)
router.use(isAuthenticated);

// Course management
router
  .route("/")
  .post(restrictTo("instructor"), upload.single("thumbnail"), createNewCourse)
  .get(restrictTo("instructor"), getMyCreatedCourses);

// Course updates (instructor only)
router.patch(
  "/c/:courseId",
  restrictTo("instructor"),
  upload.single("thumbnail"),
  updateCourseDetails
);

// Add lectures (instructor only)
router.post(
  "/c/:courseId/lectures",
  restrictTo("instructor"),
  upload.single("video"),
  addLectureToCourse
);

export default router;
