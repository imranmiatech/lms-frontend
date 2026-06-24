// features/TeacherDashApi/Createcourse/courseFormSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialCourseFormState, type CurriculumItem } from "./courseTypes";

const courseFormSlice = createSlice({
    name: "courseForm",
    initialState: initialCourseFormState,
    reducers: {
        updateBasicInfo(
            state,
            action: PayloadAction<{
                title: string;
                category: string;
                description: string;
                extraInfos: string[];
                topics: string[];
                requirement: string;
                image: string;
            }>
        ) {
            Object.assign(state, action.payload);
        },

        updateCurriculums(state, action: PayloadAction<CurriculumItem[]>) {
            state.curriculums = action.payload;
        },

        updateCurriculumItem(state, action: PayloadAction<CurriculumItem>) {
            const idx = state.curriculums.findIndex(
                (c) => c.id === action.payload.id
            );
            if (idx !== -1) {
                state.curriculums[idx] = action.payload;
            }
        },

        updateSchedule(
            state,
            action: PayloadAction<{
                startDate: string;
                time: string;
                timeZone: string;
                classDuration: number;
                language: string;
                courseDuration: number;
            }>
        ) {
            Object.assign(state, action.payload);
        },

        updatePricing(
            state,
            action: PayloadAction<{
                pricePerStudent: number;
                minStudent: number;
                maxStudent: number;
                enrollmentDeadline: string;
            }>
        ) {
            Object.assign(state, action.payload);
        },

        setCourseId(state, action: PayloadAction<string>) {
            state.courseId = action.payload;
        },

        resetCourseForm() {
            return initialCourseFormState;
        },
    },
});

export const {
    updateBasicInfo,
    updateCurriculums,
    updateCurriculumItem,
    updateSchedule,
    updatePricing,
    setCourseId,
    resetCourseForm,
} = courseFormSlice.actions;

export default courseFormSlice.reducer;