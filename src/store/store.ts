import { configureStore } from '@reduxjs/toolkit';
import contactsSlice from './slice/contacts';
const store = configureStore({
  reducer: {
    contacts: contactsSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
export default store;
