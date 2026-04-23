import React from 'react';
import { markAsRead, deleteContact } from '../firebase/services';

const ContactsManager = ({ contacts, refreshData }) => {
  const handleMarkAsRead = async (contactId) => {
    const result = await markAsRead(contactId);
    if (result.success) refreshData();
    else alert('Error: ' + result.error);
  };

  const handleDelete = async (contactId) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      const result = await deleteContact(contactId);
      if (result.success) refreshData();
      else alert('Error: ' + result.error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-['Playfair_Display'] text-[#0a1628] mb-6">Contact Messages</h2>
      
      <div className="space-y-4">
        {contacts.map(msg => (
          <div key={msg.id} className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${msg.status === 'unread' ? 'border-l-red-500' : 'border-l-gray-300'}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-[#0a1628]">{msg.name}</p>
                <p className="text-gray-500 text-sm">{msg.email} • {msg.phone}</p>
                <p className="text-gray-400 text-xs mt-1">{msg.subject}</p>
              </div>
              <div className="flex gap-2">
                {msg.status === 'unread' && (
                  <button onClick={() => handleMarkAsRead(msg.id)} className="bg-[#c9a84c] text-[#0a1628] text-xs px-3 py-1 rounded">Mark Read</button>
                )}
                <button onClick={() => handleDelete(msg.id)} className="text-red-600 text-sm">Delete</button>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{msg.message}</p>
            <p className="text-gray-400 text-xs mt-3">{new Date(msg.createdAt?.toDate()).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactsManager;