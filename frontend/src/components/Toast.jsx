import { useEffect } from 'react';
import { IoCheckmarkCircle, IoCloseCircle } from 'react-icons/io5';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
      <div className={`
        flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg
        ${type === 'success' ? 'bg-success text-white' : 'bg-red-500 text-white'}
      `}>
        {type === 'success' ? (
          <IoCheckmarkCircle className="text-xl" />
        ) : (
          <IoCloseCircle className="text-xl" />
        )}
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
