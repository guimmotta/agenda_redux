import React, { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import { useSelector } from 'react-redux'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import { Contact } from './types/Contact'
import { RootState } from './store'

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #f5f0ea; min-height: 100vh; color: #1a1a1a; }
`

const Page = styled.div`max-width: 860px; margin: 0 auto; padding: 3rem 1.5rem;`

const Title = styled.h1`
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem; font-weight: 700; color: #1a1a1a; line-height: 1.1;
`

const Subtitle = styled.p`font-size: 14px; color: #999; margin-top: 6px;`

const CountBadge = styled.span`
  display: inline-block; background: #1a1a1a; color: #f5efe6;
  font-size: 12px; font-weight: 600; padding: 3px 10px;
  border-radius: 99px; margin-left: 10px; vertical-align: middle;
`

const SectionTitle = styled.h3`
  font-family: 'Playfair Display', serif; font-size: 1rem; font-weight: 600;
  color: #888; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 1rem;
`

function App() {
  const [editing, setEditing] = useState<Contact | null>(null)
  const count = useSelector((state: RootState) => state.contacts.list.length)

  return (
    <>
      <GlobalStyle />
      <Page>
        <header style={{ marginBottom: '2.5rem' }}>
          <Title>Agenda de contatos <CountBadge>{count}</CountBadge></Title>
          <Subtitle>Gerencie seus contatos com Redux + Styled Components</Subtitle>
        </header>
        <ContactForm editing={editing} onCancel={() => setEditing(null)} />
        <SectionTitle>Contatos</SectionTitle>
        <ContactList onEdit={setEditing} />
      </Page>
    </>
  )
}

export default App
