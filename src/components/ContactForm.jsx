import { useState, useEffect } from 'react';

const EMPTY = { name: '', phone: '', email: '' };

export default function ContactForm({ editing, onSubmit, onCancel }) {
    const [form, setForm] = useState(EMPTY);
    const [error, setError] = useState('');

    useEffect(() => {
        if (editing) {
            setForm({ name: editing.name, phone: editing.phone, email: editing.email });
        } else {
            setForm(EMPTY);
        }
        setError('');
    }, [editing]);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
            setError('Все поля обязательны');
            return;
        }
        setError('');
        onSubmit(form);
        if (!editing) setForm(EMPTY);
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <h2>{editing ? 'Редактировать контакт' : 'Новый контакт'}</h2>

            <input name="name" placeholder="Имя" value={form.name} onChange={handleChange} />
            <input name="phone" placeholder="Телефон" value={form.phone} onChange={handleChange} />
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />

            {error && <p className="error">{error}</p>}

            <div className="form-actions">
                <button type="submit">{editing ? 'Сохранить' : 'Добавить'}</button>
                {editing && (
                    <button type="button" onClick={onCancel}>
                        Отмена
                    </button>
                )}
            </div>
        </form>
    );
}