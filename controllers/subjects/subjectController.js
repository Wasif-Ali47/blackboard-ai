import {
    getSubjects,
    enrollUserInSubject,
    unenrollUserFromSubject,
} from "../../services/subjects/subjectService.js";

import {
    successResponse,
    errorResponse,
} from "../../utils/apiResponse.js";

export const getSubjectsController = async (
    req,
    res
) => {
    try {
        const subjects = await getSubjects({
            userId: req.user?.id || null,
            isAuthenticated: Boolean(req.user),
            level: req.query.level || null,
            examBoard: req.query.exam_board || null,
        });

        return successResponse(
            res,
            200,
            "Subjects retrieved successfully",
            subjects
        );
    } catch (error) {
        console.error(
            "Get subjects error:",
            error
        );

        return errorResponse(
            res,
            error.statusCode || 500,
            error.statusCode
                ? error.message
                : "Failed to retrieve subjects"
        );
    }
};

export const enrollSubjectController = async (
    req,
    res
) => {
    try {
        const subject =
            await enrollUserInSubject(
                req.user.id,
                req.params.subject_id
            );

        return successResponse(
            res,
            201,
            `Successfully enrolled in ${subject.name}`,
            {}
        );
    } catch (error) {
        console.error(
            "Enroll subject error:",
            error
        );

        return errorResponse(
            res,
            error.statusCode || 500,
            error.statusCode
                ? error.message
                : "Error enrolling in subject"
        );
    }
};

export const unenrollSubjectController = async (
    req,
    res
) => {
    try {
        const result =
            await unenrollUserFromSubject(
                req.user.id,
                req.params.subject_id
            );

        return successResponse(
            res,
            200,
            `Successfully removed from ${result.subject.name}`,
            {
                deleted_chat_threads:
                    result.deletedChatThreads,
            }
        );
    } catch (error) {
        console.error(
            "Unenroll subject error:",
            error
        );

        return errorResponse(
            res,
            error.statusCode || 500,
            error.statusCode
                ? error.message
                : "Error removing from subject"
        );
    }
};
