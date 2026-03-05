import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { Project } from "@/types/project"

type ProjectState = {
    data: Project | null
    loading: boolean
    error: string | null
}

const initialState: ProjectState = {
    data: null,
    loading: false,
    error: null
}

export const fetchProject = createAsyncThunk<Project>(
    "project/fetchProject",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get<Project>("/api/project")
            return res.data
        } catch (error) {
            return rejectWithValue("Failed to load project")
        }
    }
)

const projectSlice = createSlice({
    name: "project",
    initialState,
    reducers: {},

    extraReducers: (builder) => {

        builder

            .addCase(fetchProject.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchProject.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })

            .addCase(fetchProject.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })

    }
})

export default projectSlice.reducer