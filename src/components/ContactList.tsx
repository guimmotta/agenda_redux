import React from 'react'
import styled, { keyframes } from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { removeContact } from '../store/contactsSlice'
import { RootState } from '../store'
import { Contact } from '../types/Contact'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const Card = styled.li`
  background: #fff;
  border: 1px solid #e8e4df;
  border-radius: 14px;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: ${fadeIn} 0.2s ease;
  transition: box-shadow 0.2s;

  &:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
`

const Avatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f5efe6;
  color: #c8a96e;
  font-weight: 700;
  font-size: 15px;
  font-family: 'Playfair Display', serif;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

const Info = styled.div`
  flex: 1;
  min-width: 0;
`

const Name = styled.p`
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Meta = styled.p`
  font-size: 12px;
  color: #999;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Actions = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`

const Btn = styled.button<{ $variant: 'edit' | 'delete' }>`
  height: 34px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid ${p => p.$variant === 'edit' ? '#e0dbd5' : '#ffd5d5'};
  background: ${p => p.$variant === 'edit' ? '#faf9f7' : '#fff5f5'};
  color: ${p => p.$variant === 'edit' ? '#555' : '#cc3333'};
  font-size: 12px;
  font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    background: ${p => p.$variant === 'edit' ? '#f0ece6' : '#ffe0e0'};
  }
`

const Empty = styled.div`
  text-align: center;
  padding: 3rem;
  color: #bbb;
  font-size: 14px;
`

interface Props {
  onEdit: (contact: Contact) => void
}

const ContactList: React.FC<Props> = ({ onEdit }) => {
  const dispatch = useDispatch()
  const contacts = useSelector((state: RootState) => state.contacts.list)

  const getInitials = (nome: string) =>
    nome.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()

  if (contacts.length === 0) {
    return <Empty>Nenhum contato cadastrado ainda.</Empty>
  }

  return (
    <List>
      {contacts.map(contact => (
        <Card key={contact.id}>
          <Avatar>{getInitials(contact.nome)}</Avatar>
          <Info>
            <Name>{contact.nome}</Name>
            <Meta>{contact.email} · {contact.telefone}</Meta>
          </Info>
          <Actions>
            <Btn $variant="edit" onClick={() => onEdit(contact)}>Editar</Btn>
            <Btn $variant="delete" onClick={() => dispatch(removeContact(contact.id))}>Deletar</Btn>
          </Actions>
        </Card>
      ))}
    </List>
  )
}

export default ContactList
