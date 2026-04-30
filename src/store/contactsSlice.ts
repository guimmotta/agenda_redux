import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Contact } from '../types/Contact'

interface ContactsState {
  list: Contact[]
}

const initialState: ContactsState = {
  list: [
    { id: '1', nome: 'Gian Souza', email: 'gian@ebac.com.br', telefone: '11912345678' },
    { id: '2', nome: 'Bruna Costa', email: 'bruna@ebac.com.br', telefone: '15932635178' },
  ],
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact(state, action: PayloadAction<Contact>) {
      state.list.push(action.payload)
    },
    removeContact(state, action: PayloadAction<string>) {
      state.list = state.list.filter(c => c.id !== action.payload)
    },
    editContact(state, action: PayloadAction<Contact>) {
      const index = state.list.findIndex(c => c.id === action.payload.id)
      if (index !== -1) state.list[index] = action.payload
    },
  },
})

export const { addContact, removeContact, editContact } = contactsSlice.actions
export default contactsSlice.reducer
