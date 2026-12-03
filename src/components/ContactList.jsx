import ContactCard from './ContactCard';

export default function ContactList({ contacts, onToggleFavorite, onEdit, onDelete }) {
    if (contacts.length === 0) {
        return <p className="empty">Контактов пока нет</p>;
    }

    return (
        <ul className="contact-list">
            {contacts.map((c) => (
                <ContactCard
                    key={c.id}
                    contact={c}
                    onToggleFavorite={onToggleFavorite}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
}