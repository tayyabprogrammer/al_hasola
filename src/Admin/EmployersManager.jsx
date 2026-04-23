import React, { useState } from 'react';
import { updateEmployerStatus } from '../firebase/services';
import { generateEmployerPDF } from '../utils/employerPDFGenerator';
import EmployerDetailsModal from './EmployerDetailsModal';

const EmployersManager = ({ employers, refreshData }) => {
  const [selectedEmployer, setSelectedEmployer] = useState(null);

  const handleStatusUpdate = async (inquiryId, status) => {
    const result = await updateEmployerStatus(inquiryId, status);
    if (result.success) refreshData();
    else alert('Error: ' + result.error);
  };

  const handleDownloadPDF = (employer) => {
    generateEmployerPDF(employer);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-600';
      case 'contacted': return 'bg-blue-100 text-blue-600';
      case 'processing': return 'bg-purple-100 text-purple-600';
      case 'completed': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-['Playfair_Display'] text-[#0a1628]">Employer Inquiries</h2>
        <p className="text-sm text-gray-500">Total: {employers.length} inquiries</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left text-sm font-semibold">Company Name</th>
                <th className="p-3 text-left text-sm font-semibold">Contact Person</th>
                <th className="p-3 text-left text-sm font-semibold">Email</th>
                <th className="p-3 text-left text-sm font-semibold">Phone</th>
                <th className="p-3 text-left text-sm font-semibold">Country</th>
                <th className="p-3 text-left text-sm font-semibold">Workers</th>
                <th className="p-3 text-left text-sm font-semibold">Status</th>
                <th className="p-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employers.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">
                    No employer inquiries yet.
                  </td>
                </tr>
              ) : (
                employers.map((inquiry) => (
                  <tr key={inquiry.id} className="border-t hover:bg-gray-50">
                    <td className="p-3 text-sm font-medium">{inquiry.companyName}</td>
                    <td className="p-3 text-sm">{inquiry.contactPerson}</td>
                    <td className="p-3 text-sm">
                      <a href={`mailto:${inquiry.email}`} className="text-blue-600 hover:underline">
                        {inquiry.email}
                      </a>
                    </td>
                    <td className="p-3 text-sm">
                      <a href={`tel:${inquiry.phone}`} className="text-gray-600 hover:text-[#c9a84c]">
                        {inquiry.phone}
                      </a>
                    </td>
                    <td className="p-3 text-sm">{inquiry.country}</td>
                    <td className="p-3 text-sm">{inquiry.workersRequired}</td>
                    <td className="p-3">
                      <select
                        value={inquiry.status || 'pending'}
                        onChange={(e) => handleStatusUpdate(inquiry.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(inquiry.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => setSelectedEmployer(inquiry)}
                          className="text-blue-600 text-sm hover:underline"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDownloadPDF(inquiry)}
                          className="text-[#c9a84c] text-sm hover:underline flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                          </svg>
                          PDF
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employer Details Modal */}
      {selectedEmployer && (
        <EmployerDetailsModal
          employer={selectedEmployer}
          onClose={() => setSelectedEmployer(null)}
          onDownload={() => {
            setSelectedEmployer(null);
          }}
        />
      )}
    </div>
  );
};

export default EmployersManager;