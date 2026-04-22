import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserState {
    loading: boolean;
    user: {
        first_name: string;
        last_name: string;
        permissions: string[];
    } | null;
}

const initialState: UserState = {
    loading: false,
    user: null
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loggedUser: (state, action: PayloadAction<{ loading: boolean; user: UserState["user"] }>) => {
            state.loading = action.payload.loading;
            state.user = action.payload.user;
        }
    }
});

export const { loggedUser } = userSlice.actions;
export default userSlice.reducer;
