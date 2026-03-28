import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = 'http://localhost:8000'

export default function ContactList() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const fetchContacts = () => {
    setLoading(true)
    fetch(`${API}/contacts`)
      .then(r => r.json())
      .then(data => { setContacts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { fetchContacts() }, [])

  return (
    <div>
      <h1>Contact List</h1>
      {loading ? (
        <p>Loading...</p>
      ) : contacts.length === 0 ? (
        <p>No contacts yet. Go to <strong>Manage Contacts</strong> to add one.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Telephone</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c, i) => (
              <tr key={c.id}>
                <td>{i + 1}</td>
                <td>{c.name}</td>
                <td>{c.telephone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button className="btn" onClick={() => navigate('/manage')} style={{ marginTop: '1rem' }}>
        + Add Contact
      </button>
    </div>
  )
}
