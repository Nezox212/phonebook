export default function ContactCard({ contact, onToggleFavorite, onEdit, onDelete }) {
    return (
        <li className="contact-card">
            <button
                className={`star ${contact.favorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(contact)}
                title={contact.favorite ? 'Убрать из избранного' : 'В избранное'}
            >
                {contact.favorite ? '★' : '☆'}
            </button>

            <div className="info">
                <strong>{contact.name}</strong>
                <span>{contact.phone}</span>
                <span>{contact.email}</span>
            </div>

            <div className="actions">
                <button onClick={() => onEdit(contact)}>Изменить</button>
                <button onClick={() => onDelete(contact.id)}>Удалить</button>
            </div>
        </li>
    );
}