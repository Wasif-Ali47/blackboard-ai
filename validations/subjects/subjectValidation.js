import { param, query } from "express-validator";

export const subjectListValidation = [
    query("level")
        .optional()
        .isIn(["O", "A"])
        .withMessage('level must be either "O" or "A"'),

    query("exam_board")
        .optional()
        .isIn([
            "cambridge",
            "edexcel",
            "aqa",
            "ocr",
            "wjec",
        ])
        .withMessage(
            "exam_board must be a valid exam board"
        ),
];

export const subjectIdValidation = [
    param("subject_id")
        .isInt({ min: 1 })
        .withMessage("subject_id must be a valid subject ID"),
];