const BASE_URL = 'http://localhost:3000/contacts';

async function handle(res) {
    if (!res.ok) {
        throw new Error(`Ошибка сервера: ${res.status}`);
    }
    return res.status === 204 ? null : res.json();
}

export const getContacts = () => fetch(BASE_URL).then(handle);

export const getContactById = (id) => fetch(`${BASE_URL}/${id}`).then(handle);

export const addContact = (contact) =>
    fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
    }).then(handle);

export const updateContact = (id, contact) =>
    fetch(`${BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
    }).then(handle);

export const patchContact = (id, patch) =>
    fetch(`${BASE_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
    }).then(handle);

export const deleteContact = (id) =>
    fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }).then(handle);