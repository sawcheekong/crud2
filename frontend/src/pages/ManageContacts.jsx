import { useEffect, useState } from 'react'

const API = 'http://localhost:8000'

export default function ManageContacts() {
  const [contacts, setContacts] = useState([])
  const [form, setForm] = useState({ name: '', telephone: '' })
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  const fetchContacts = () => {
    fetch(`${API}/contacts`)
      .then(r => r.json())
      .then(setContacts)
  }

  useEffect(() => { fetchContacts() }, [])

  const showMessage = (msg) => {
    setMessage(msg)
    setTimeout(() => setMessage(''), 3000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `${API}/contacts/${editingId}` : `${API}/contacts`
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(r => r.json())
      .then(() => {
        fetchContacts()
        setForm({ name: '', telephone: '' })
        setEditingId(null)
        showMessage(editingId ? 'Contact updated!' : 'Contact added!')
      })
  }

  const handleEdit = (contact) => {
    setEditingId(contact.id)
    setForm({ name: contact.name, telephone: contact.telephone })
  }

  const handleDelete = (id) => {
    if (!window.confirm('Delete this contact?')) return
    fetch(`${API}/contacts/${id}`, { method: 'DELETE' })
      .then(() => { fetchContacts(); showMessage('Contact deleted.') })
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm({ name: '', telephone: '' })
  }

  return (
    <div>
      <h1>Manage Contacts</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Contact' : 'Add Contact'}</h2>
        {message && <p className="msg">{message}</p>}
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
            placeholder="Full name"
          />
        </div>
        <div className="form-group">
          <label>Telephone</label>
          <input
            type="text"
            value={form.telephone}
            onChange={e => setForm({ ...form, telephone: e.target.value })}
            required
            placeholder="Phone number"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2 style={{ marginTop: '2rem' }}>All Contacts</h2>
      {contacts.length === 0 ? (
        <p>No contacts yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Telephone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c, i) => (
              <tr key={c.id} className={editingId === c.id ? 'editing' : ''}>
                <td>{i + 1}</td>
                <td>{c.name}</td>
                <td>{c.telephone}</td>
                <td>
                  <button className="btn btn-sm btn-edit" onClick={() => handleEdit(c)}>Edit</button>
                  <button className="btn btn-sm btn-delete" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
