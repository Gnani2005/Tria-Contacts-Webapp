import { useState, useEffect } from 'react';
import { IoAddOutline } from 'react-icons/io5';
import SearchBar from './components/SearchBar';
import ContactList from './components/ContactList';
import AddContactForm from './components/AddContactForm';
import ContactDetailModal from './components/ContactDetailModal';
import Toast from './components/Toast';
import { useDebounce } from './hooks/useDebounce';
import { getContacts, addContact, updateContact, deleteContact } from './api/mockApi';

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 200);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    setLoading(true);
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      console.error('Error loading contacts:', error);
      setToast({ message: 'Failed to load contacts', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = async (newContact) => {
    try {
      await addContact(newContact);
      setContacts(prev => [...prev, newContact]);
      setToast({ message: 'Contact added successfully!', type: 'success' });
    } catch (error) {
      console.error('Error adding contact:', error);
      setToast({ message: 'Failed to add contact', type: 'error' });
    }
  };

  const handleToggleFavorite = async (id) => {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;
    
    try {
      await updateContact(id, { favorite: !contact.favorite });
      setContacts(prev =>
        prev.map(c => (c.id === id ? { ...c, favorite: !c.favorite } : c))
      );
    } catch (error) {
      console.error('Error updating contact:', error);
      setToast({ message: 'Failed to update contact', type: 'error' });
    }
  };

  const handleCardClick = (contact) => {
    setSelectedContact(contact);
    setIsDetailModalOpen(true);
  };

  const handleUpdateContact = async (id, updates) => {
    try {
      await updateContact(id, updates);
      setContacts(prev =>
        prev.map(c => (c.id === id ? { ...c, ...updates } : c))
      );
      setToast({ message: 'Contact updated successfully!', type: 'success' });
      setIsDetailModalOpen(false);
      setSelectedContact(null);
    } catch (error) {
      console.error('Error updating contact:', error);
      setToast({ message: 'Failed to update contact', type: 'error' });
    }
  };

  const handleDeleteContact = async (id) => {
    try {
      await deleteContact(id);
      setContacts(prev => prev.filter(c => c.id !== id));
      setToast({ message: 'Contact deleted successfully!', type: 'success' });
    } catch (error) {
      console.error('Error deleting contact:', error);
      setToast({ message: 'Failed to delete contact', type: 'error' });
    }
  };

  const filteredContacts = contacts.filter(contact => {
    if (!debouncedSearchTerm) return true;
    const searchLower = debouncedSearchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(searchLower) ||
      contact.email?.toLowerCase().includes(searchLower)
    );
  });

  // Sort: favorites first, then by name
  const sortedContacts = [...filteredContacts].sort((a, b) => {
    if (a.favorite && !b.favorite) return -1;
    if (!a.favorite && b.favorite) return 1;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              📇 Contact List
            </h1>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <IoAddOutline className="text-xl" />
              Add Contact
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>

        {/* Contact List */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-600">Loading contacts...</p>
          </div>
        ) : (
          <ContactList
            contacts={sortedContacts}
            onToggleFavorite={handleToggleFavorite}
            onCardClick={handleCardClick}
          />
        )}
      </main>

      {/* Floating Add Button (Mobile) */}
      <button
        onClick={() => setIsAddModalOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        aria-label="Add Contact"
      >
        <IoAddOutline className="text-2xl" />
      </button>

      {/* Add Contact Modal */}
      <AddContactForm
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddContact}
      />

      {/* Contact Detail Modal */}
      <ContactDetailModal
        contact={selectedContact}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedContact(null);
        }}
        onUpdate={handleUpdateContact}
        onDelete={handleDeleteContact}
      />

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
