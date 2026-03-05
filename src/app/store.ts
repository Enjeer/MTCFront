import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/features/auth/authSlice'
import projectReducer from '@/features/project/projectSlice'
// import assignmentsReducer from '@/features/assignments/assignmentsSlice'
// import uiReducer from '@/features/ui/uiSlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        project: projectReducer
        // assignments: assignmentsReducer,
        // ui: uiReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch