from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = os.path.join(os.path.dirname(__file__), "contacts.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            telephone TEXT NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()


init_db()


class ContactIn(BaseModel):
    name: str
    telephone: str


@app.get("/contacts")
def list_contacts():
    conn = get_db()
    rows = conn.execute("SELECT * FROM contacts ORDER BY name").fetchall()
    conn.close()
    return [dict(r) for r in rows]


@app.post("/contacts", status_code=201)
def create_contact(contact: ContactIn):
    conn = get_db()
    cursor = conn.execute(
        "INSERT INTO contacts (name, telephone) VALUES (?, ?)",
        (contact.name, contact.telephone),
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return {"id": new_id, "name": contact.name, "telephone": contact.telephone}


@app.put("/contacts/{contact_id}")
def update_contact(contact_id: int, contact: ContactIn):
    conn = get_db()
    result = conn.execute(
        "UPDATE contacts SET name=?, telephone=? WHERE id=?",
        (contact.name, contact.telephone, contact_id),
    )
    conn.commit()
    conn.close()
    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"id": contact_id, "name": contact.name, "telephone": contact.telephone}


@app.delete("/contacts/{contact_id}")
def delete_contact(contact_id: int):
    conn = get_db()
    result = conn.execute("DELETE FROM contacts WHERE id=?", (contact_id,))
    conn.commit()
    conn.close()
    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"detail": "Deleted"}
