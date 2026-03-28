import { Routes, Route, NavLink } from 'react-router-dom'
import ContactList from './pages/ContactList'
import ManageContacts from './pages/ManageContacts'
import './App.css'

function Sidebar() {
  return (
    <nav className="sidebar">
      <h2 className="sidebar-title">Contacts</h2>
      <ul>
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            Contact List
          </NavLink>
        </li>
        <li>
          <NavLink to="/manage" className={({ isActive }) => isActive ? 'active' : ''}>
            Manage Contacts
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<ContactList />} />
          <Route path="/manage" element={<ManageContacts />} />
          <Route path="/manage/:id" element={<ManageContacts />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
