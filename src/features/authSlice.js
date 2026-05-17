import { createSlice } from "@reduxjs/toolkit";

const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
const savedUser = JSON.parse(localStorage.getItem("user")) || null;

const initialState = {
  users: savedUsers,
  currentUser: savedUser,
  isLoggedIn: !!savedUser,
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const { email } = action.payload;

      const exists = state.users.find(u => u.email === email);

      if (exists) {
        state.error = "User already exists with this email";
        return;
      }

      state.users.push(action.payload);
      localStorage.setItem("users", JSON.stringify(state.users));
      state.error = null;
    },

    login: (state, action) => {
      const { email, password } = action.payload;

      const user = state.users.find(
        u => u.email === email && u.password === password
      );

      if (!user) {
        state.error = "Invalid email or password";
        state.isLoggedIn = false;
        state.currentUser = null;
        return;
      }

      state.currentUser = user;
      state.isLoggedIn = true;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");
      state.error = null;
    },

    logout: (state) => {
      state.currentUser = null;
      state.isLoggedIn = false;
      localStorage.setItem("isLoggedIn", "false");
    },

    clearError: (state) => {
      state.error = null;
    }
  }
});

export const { signup, login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;