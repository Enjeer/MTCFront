import { createSlice } from "@reduxjs/toolkit";
import StorageService from "@/services/storageService";

export interface dashboardState {
    user: { 
        user_uid: string,
    } | null
    project: {
        project_uid: string,
        project_state: string
    } | null
    error: string | null
    isAuthChecked: boolean
}

const initialState: dashboardState = {
    user: StorageService.getItem<{}>('user') || null,
    project: StorageService.getItem<{}>('project') || null,
    error: null,
    isAuthChecked: false,
};

export const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState
})