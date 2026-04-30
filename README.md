# Agenda de Contatos — Redux + Styled Components

Contact list app built with React, Redux Toolkit and Styled Components.

## Features

- Add, edit and delete contacts
- State management with Redux Toolkit
- Styled Components for styling
- TypeScript

## Stack

- React 18
- Redux Toolkit
- React Redux
- Styled Components
- TypeScript

## Running

```bash
npm install
npm start
```

## Project structure

```
src/
├── components/
│   ├── ContactForm.tsx   # add/edit form
│   └── ContactList.tsx   # contacts list
├── store/
│   ├── index.ts          # Redux store
│   └── contactsSlice.ts  # contacts slice (add, edit, remove)
├── types/
│   └── Contact.ts        # Contact interface
├── App.tsx
└── index.tsx
```
