import axios from 'axios';

const http = axios.create({
    baseURL: 'http://localhost:3000',
    headers: { 'Content-Type': 'application/json' },
});

export const getContacts = () => http.get('/contacts').then((r) => r.data);

export const getContactById = (id) => http.get(`/contacts/${id}`).then((r) => r.data);

export const addContact = (contact) => http.post('/contacts', contact).then((r) => r.data);

export const updateContact = (id, contact) =>
    http.put(`/contacts/${id}`, contact).then((r) => r.data);

export const patchContact = (id, patch) =>
    http.patch(`/contacts/${id}`, patch).then((r) => r.data);

export const deleteContact = (id) => http.delete(`/contacts/${id}`).then(() => null);