import React from 'react';
import { generateEmployerPDF } from '../utils/employerPDFGenerator';

const EmployerDetailsModal = ({ employer, onClose, onDownload }) => {
  if (!employer) return null;

  const handleDownload = () => {
    generateEmployerPDF(employer);
    onDownload();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#0a1628] text-white p-4 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-xl font-['Playfair_Display']">Employer Inquiry Details</h2>
          <button onClick={onClose} className="text-white/70 hover:text-white text-2xl">&times;</button>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Company Information */}
          <div>
            <h3 className="text-[#c9a84c] font-semibold border-b border-gray-200 pb-2 mb-3">Company Information</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Company Name:</span> {employer.companyName}</div>
              <div><span className="text-gray-500">Country:</span> {employer.country}</div>
              <div><span className="text-gray-500">Workers Required:</span> {employer.workersRequired}</div>
              <div className="col-span-2"><span className="text-gray-500">Job Titles:</span> {employer.jobTitles}</div>
            </div>
          </div>
          
          {/* Contact Information */}
          <div>
            <h3 className="text-[#c9a84c] font-semibold border-b border-gray-200 pb-2 mb-3">Contact Information</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Contact Person:</span> {employer.contactPerson}</div>
              <div><span className="text-gray-500">Email:</span> {employer.email}</div>
              <div><span className="text-gray-500">Phone:</span> {employer.phone}</div>
            </div>
          </div>
          
          {/* Additional Requirements */}
          {employer.message && (
            <div>
              <h3 className="text-[#c9a84c] font-semibold border-b border-gray-200 pb-2 mb-3">Additional Requirements</h3>
              <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg">{employer.message}</p>
            </div>
          )}
          
          {/* Status */}
          <div>
            <h3 className="text-[#c9a84c] font-semibold border-b border-gray-200 pb-2 mb-3">Inquiry Status</h3>
            <div className="flex items-center gap-3">
              <span className={`text-sm px-3 py-1 rounded-full ${
                employer.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                employer.status === 'contacted' ? 'bg-blue-100 text-blue-600' :
                employer.status === 'processing' ? 'bg-purple-100 text-purple-600' :
                'bg-green-100 text-green-600'
              }`}>
                {employer.status || 'Pending'}
              </span>
              <span className="text-gray-400 text-xs">
                Submitted: {new Date(employer.createdAt?.toDate()).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 p-4 rounded-b-2xl flex gap-3 justify-end">
          <button
            onClick={handleDownload}
            className="bg-[#c9a84c] text-[#0a1628] px-4 py-2 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            Download PDF
          </button>
          <button
            onClick={onClose}
            className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployerDetailsModal;