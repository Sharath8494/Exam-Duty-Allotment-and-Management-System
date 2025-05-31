const express = require("express");
const router = express.Router();
const examController = require("../controllers/examController");

// Create new exam
router.post("/exams", examController.createExam);

// Get an exam by ID
router.get("/exams/:id", examController.getExamById);

// Update exam
router.put("/exams/:id", examController.updateExam);

router.get("/exams-with-dates", examController.getAllExamsWithDates);

// Delete exam
router.delete("/exams/:id", examController.deleteExam);

router.post("/save-selections",examController.saveExamSelections);

router.get("/saved-selections/:id",examController.selected_exams)

module.exports = router;
