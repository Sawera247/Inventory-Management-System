// src/features/uiSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  modal: null, // { type: 'confirm', message: '', onConfirm: fn }
  alert: null   // { type: 'success'|'error'|'warning', message: '' }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading(state, action) { state.loading = action.payload; },
    showModal(state, action) { state.modal = action.payload; },
    hideModal(state) { state.modal = null; },
    showAlert(state, action) { state.alert = action.payload; },
    hideAlert(state) { state.alert = null; }
  }
});

export const { setLoading, showModal, hideModal, showAlert, hideAlert } = uiSlice.actions;
export default uiSlice.reducer;
