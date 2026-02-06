import React, { useState } from 'react';
import InviteModal from '../../components/InviteModal';

const InviteModalPage = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="p-8 h-screen bg-gray-100 flex flex-col items-center justify-center">
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 bg-primary text-white rounded-lg shadow-lg"
      >
        Open Invite Modal
      </button>
      {isOpen && <InviteModal onClose={() => setIsOpen(false)} />}
    </div>
  );
};

export default InviteModalPage;
