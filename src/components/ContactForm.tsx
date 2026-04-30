import React, { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import { useDispatch } from 'react-redux'
import { addContact, editContact } from '../store/contactsSlice'
import { Contact } from '../types/Contact'

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-12px); }
  to   { opacity: 1; transform: translateY(0); }
`

const FormCard = styled.div`
  background: #ffffff;
  border: 1px solid #e8e4df;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  animation: ${slideDown} 0.25s ease;
`

const FormTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1.25rem;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 12px;
  align-items: end;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const Label = styled.label`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #888;
`

const Input = styled.input`
  height: 44px;
  border: 1px solid #e0dbd5;
  border-radius: 10px;
  padding: 0 14px;
  font-size: 14px;
  font-family: 'DM Sans', sans-serif;
  color: #1a1a1a;
  background: #faf9f7;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: #c8a96e;
    box-shadow: 0 0 0 3px rgba(200, 169, 110, 0.12);
    background: #fff;
  }

  &::placeholder { color: #bbb; }
`

const SubmitBtn = styled.button<{ $editing: boolean }>`
  height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  border: none;
  background: ${p => p.$editing ? '#2d6a4f' : '#1a1a1a'};
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s, transform 0.1s;

  &:hover { background: ${p => p.$editing ? '#1b4332' : '#333'}; }
  &:active { transform: scale(0.97); }
`

interface Props {
  editing: Contact | null
  onCancel: () => void
}

const ContactForm: React.FC<Props> = ({ editing, onCancel }) => {
  const dispatch = useDispatch()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  useEffect(() => {
    if (editing) {
      setNome(editing.nome)
      setEmail(editing.email)
      setTelefone(editing.telefone)
    } else {
      setNome(''); setEmail(''); setTelefone('')
    }
  }, [editing])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome.trim() || !email.trim() || !telefone.trim()) return

    if (editing) {
      dispatch(editContact({ id: editing.id, nome, email, telefone }))
    } else {
      dispatch(addContact({ id: Date.now().toString(), nome, email, telefone }))
    }
    setNome(''); setEmail(''); setTelefone('')
    onCancel()
  }

  return (
    <FormCard>
      <FormTitle>{editing ? 'Editar contato' : 'Novo contato'}</FormTitle>
      <form onSubmit={handleSubmit}>
        <Grid>
          <Field>
            <Label>Nome completo</Label>
            <Input placeholder="Ex: João Silva" value={nome} onChange={e => setNome(e.target.value)} />
          </Field>
          <Field>
            <Label>E-mail</Label>
            <Input type="email" placeholder="joao@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          </Field>
          <Field>
            <Label>Telefone</Label>
            <Input placeholder="11999998888" value={telefone} onChange={e => setTelefone(e.target.value)} />
          </Field>
          <div style={{ display: 'flex', gap: 8 }}>
            <SubmitBtn type="submit" $editing={!!editing}>
              {editing ? 'Salvar' : 'Adicionar'}
            </SubmitBtn>
            {editing && (
              <SubmitBtn type="button" $editing={false} onClick={onCancel} style={{ background: '#888' }}>
                Cancelar
              </SubmitBtn>
            )}
          </div>
        </Grid>
      </form>
    </FormCard>
  )
}

export default ContactForm
