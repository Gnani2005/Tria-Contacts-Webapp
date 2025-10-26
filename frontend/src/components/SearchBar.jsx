import { IoSearchSharp, IoClose } from 'react-icons/io5';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="relative">
      <IoSearchSharp className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or email..."
        className="w-full pl-12 pr-10 py-3 rounded-lg shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        aria-label="Search contacts"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <IoClose className="text-xl" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
