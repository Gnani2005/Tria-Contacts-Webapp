import { IoStar, IoStarOutline, IoMailOutline, IoCallOutline, IoBusinessOutline } from 'react-icons/io5';

const ContactCard = ({ contact, onToggleFavorite, onCardClick }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarGradient = (name) => {
    const colors = [
      'from-blue-400 to-purple-500',
      'from-pink-400 to-red-500',
      'from-green-400 to-teal-500',
      'from-yellow-400 to-orange-500',
      'from-indigo-400 to-blue-500',
      'from-purple-400 to-pink-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div
      className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer border border-gray-100"
      onClick={() => onCardClick(contact)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold bg-gradient-to-br ${getAvatarGradient(contact.name)}`}>
          {getInitials(contact.name)}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(contact.id);
          }}
          className="text-2xl hover:scale-110 transition-transform"
          aria-label={contact.favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {contact.favorite ? (
            <IoStar className="text-yellow-400" />
          ) : (
            <IoStarOutline className="text-gray-300 hover:text-yellow-400" />
          )}
        </button>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{contact.name}</h3>

      <div className="space-y-2">
        {contact.email && (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <IoMailOutline />
            <span className="truncate">{contact.email}</span>
          </div>
        )}
        {contact.phone && (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <IoCallOutline />
            <span>{contact.phone}</span>
          </div>
        )}
        {contact.company && (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <IoBusinessOutline />
            <span>{contact.company}</span>
          </div>
        )}
      </div>

      {contact.notes && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm text-gray-500 line-clamp-2">{contact.notes}</p>
        </div>
      )}
    </div>
  );
};

export default ContactCard;
