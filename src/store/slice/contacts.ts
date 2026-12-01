import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ContactsState } from '../../models/data/contactsState';

const initialState: ContactsState = {
  contacts: [],
  user:{}
};
const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    setContacts: (state, action: PayloadAction<any>) => {
      state.contacts = action.payload;
    },
    setUser: (state, action: PayloadAction<any>) => {
      state.user["userInfo"] = action.payload.userInfo;
      state.user["phoneInfo"] = action.payload.phoneInfo;
      state.user["adressInfo"] = action.payload.adressInfo;
    },
    resetData:(state)=>{
    state.user={}  
    }
  },
});

export const { setContacts,setUser,resetData } = contactsSlice.actions;
export default contactsSlice.reducer;
