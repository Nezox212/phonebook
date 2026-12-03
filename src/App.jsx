import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Loader from './components/Loader';
import {
  getContacts,
  addContact,
  updateContact,
  patchContact,
  deleteContact,
} from './api/contactsAxios';
import './App.css';

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    getContacts()
        .then(setContacts)
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (data) => {
    try {
      const created = await addContact({ ...data, favorite: false });
      setContacts((prev) => [...prev, created]);
    } catch (e) {
      alert(e.message);
    }
  };

  const handleUpdate = async (data) => {
    try {
      const updated = await updateContact(editing.id, {
        ...editing,
        ...data,
      });
      setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setEditing(null);
    } catch (e) {
      alert(e.message);
    }
  };

  const handleToggleFavorite = async (contact) => {
    try {
      const updated = await patchContact(contact.id, { favorite: !contact.favorite });
      setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    } catch (e) {
      alert(e.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить контакт?')) return;
    try {
      await deleteContact(id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
      if (editing?.id === id) setEditing(null);
    } catch (e) {
      alert(e.message);
    }
  };

  if (loading) return <Loader />;
  if (error) return <p className="error">Не удалось загрузить контакты: {error}</p>;

  return (
      <div className="app">
        <h1>Телефонная книга</h1>

        <ContactForm
            editing={editing}
            onSubmit={editing ? handleUpdate : handleAdd}
            onCancel={() => setEditing(null)}
        />

        <ContactList
            contacts={contacts}
            onToggleFavorite={handleToggleFavorite}
            onEdit={setEditing}
            onDelete={handleDelete}
        />
      </div>
  );
}