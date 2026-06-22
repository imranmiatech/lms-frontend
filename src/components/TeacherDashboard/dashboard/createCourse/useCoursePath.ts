// useCoursePath.ts
import { useParams } from "react-router-dom";

export const useCoursePath = (): { basePath: string; isEditMode: boolean } => {
    const { courseId } = useParams<{ courseId?: string }>();
    const isEditMode = courseId !== undefined;
    const basePath = isEditMode ? `/teacher/edit-course/${courseId}` : `/teacher/create-course`;

    return { basePath, isEditMode };
};
