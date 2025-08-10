import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  userName: string | null;
  token: string | null;
}

const initialState: AuthState = {
  userName: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserName: (state, action: PayloadAction<string>) => {
      state.userName = action.payload;
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    clearUserName: (state) => {
      state.userName = null;
    },
  },
});

export const { setUserName, clearUserName, setToken } = authSlice.actions;
export default authSlice.reducer;
