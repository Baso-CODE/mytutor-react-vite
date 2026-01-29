import { createSlice } from "@reduxjs/toolkit";

// Initial state based on the new User model
const initialState = {
  id: null,
  name: null,
  email: null,
  contact: null,
  address: null,
  nip: null,
  position: null,
  workHours: null,
  placement: null,
  profilePhoto: null,
  url_image: null,
  isDeleted: false,
  joinedAt: null,
};

// Create slice
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginAction: (state, action) => {
      const {
        id,
        name,
        email,
        contact,
        address,
        nip,
        position,
        workHours,
        placement,
        profilePhoto,
        url_image,
        isDeleted,
        joinedAt,
      } = action.payload;

      state.id = id ?? null;
      state.name = name ?? null;
      state.email = email ?? null;
      state.contact = contact ?? null;
      state.address = address ?? null;
      state.nip = nip ?? null;
      state.position = position ?? null;
      state.workHours = workHours ?? null;
      state.placement = placement ?? null;
      state.profilePhoto = profilePhoto ?? null;
      state.url_image = url_image ?? null;
      state.isDeleted = isDeleted ?? false;
      state.joinedAt = joinedAt ?? null;
    },
    logoutAction: (state) => {
      state.id = null;
      state.name = null;
      state.email = null;
      state.contact = null;
      state.address = null;
      state.nip = null;
      state.position = null;
      state.workHours = null;
      state.placement = null;
      state.profilePhoto = null;
      state.url_image = null;
      state.isDeleted = false;
      state.joinedAt = null;
    },
  },
});

// Export actions
export const { loginAction, logoutAction } = userSlice.actions;

// Export reducer
export default userSlice.reducer;
