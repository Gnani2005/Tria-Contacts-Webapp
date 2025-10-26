import { initialContacts } from '../data/contacts';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let contacts = [...initialContacts];

export const getContacts = async () => {
  await delay(500); // Simulate network delay
  return contacts;
};

export const addContact = async (contact) => {
  await delay(300);
  const newContact = {
    ...contact,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  contacts.push(newContact);
  return newContact;
};

export const deleteContact = async (id) => {
  await delay(200);
  contacts = contacts.filter(c => c.id !== id);
  return { success: true };
};

export const updateContact = async (id, updates) => {
  await delay(300);
  const index = contacts.findIndex(c => c.id === id);
  if (index === -1) throw new Error('Contact not found');
  contacts[index] = { ...contacts[index], ...updates };
  return contacts[index];
};
