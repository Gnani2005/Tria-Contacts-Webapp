import ContactCard from './ContactCard';
import { IoPeopleOutline } from 'react-icons/io5';

const ContactList = ({ contacts, onToggleFavorite, onCardClick }) => {
  if (contacts.length === 0) {
    return (
      <div className="text-center py-16">
        <IoPeopleOutline className="text-6xl text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No contacts found</h3>
        <p className="text-gray-500">
          {contacts.length === 0 
            ? 'Add your first contact to get started!'
            : 'Try adjusting your search filters.'
          }
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 text-gray-600 text-sm">
        {contacts.length} {contacts.length === 1 ? 'contact' : 'contacts'}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onToggleFavorite={onToggleFavorite}
            onCardClick={onCardClick}
          />
        ))}
      </div>
    </>
  );
};

export default ContactList;
