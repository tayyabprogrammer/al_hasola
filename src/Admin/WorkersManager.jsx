import React from 'react';
import { updateWorkerStatus, deleteWorker } from '../firebase/services';
import { generateWorkerPDF } from '../utils/pdfGenerator';

const WorkersManager = ({ workers, refreshData }) => {
  const handleStatusUpdate = async (workerId, status) => {
    const result = await updateWorkerStatus(workerId, status);
    if (result.success) refreshData();
    else alert('Error: ' + result.error);
  };

  const handleDelete = async (workerId) => {
    if (window.confirm('Are you sure you want to delete this registration?')) {
      const result = await deleteWorker(workerId);
      if (result.success) refreshData();
      else alert('Error: ' + result.error);
    }
  };

  const handleDownloadPDF = (worker) => {
    generateWorkerPDF(worker);
  };

  return (
    <div>
      <h2 className="text-2xl font-['Playfair_Display'] text-[#0a1628] mb-6">Worker Registrations</h2>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left text-sm font-semibold">Name</th>
                <th className="p-3 text-left text-sm font-semibold">CNIC</th>
                <th className="p-3 text-left text-sm font-semibold">Phone</th>
                <th className="p-3 text-left text-sm font-semibold">Skills</th>
                <th className="p-3 text-left text-sm font-semibold">Preferred Country</th>
                <th className="p-3 text-left text-sm font-semibold">Status</th>
                <th className="p-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {workers.map(worker => (
                <tr key={worker.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 text-sm font-medium">{worker.fullName}</td>
                  <td className="p-3 text-sm">{worker.cnic}</td>
                  <td className="p-3 text-sm">{worker.phone}</td>
                  <td className="p-3 text-sm">{worker.skills}</td>
                  <td className="p-3 text-sm">{worker.preferredCountry}</td>
                  <td className="p-3">
                    <select
                      value={worker.status}
                      onChange={(e) => handleStatusUpdate(worker.id, e.target.value)}
                      className={`text-xs px-2 py-1 rounded-full border ${
                        worker.status === 'approved' ? 'bg-green-100 text-green-600 border-green-200' :
                        worker.status === 'rejected' ? 'bg-red-100 text-red-600 border-red-200' :
                        'bg-yellow-100 text-yellow-600 border-yellow-200'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {/* View Details Button */}
                      <button
                        onClick={() => alert(`
                          Full Name: ${worker.fullName}
                          Father Name: ${worker.fatherName}
                          CNIC: ${worker.cnic}
                          DOB: ${worker.dateOfBirth}
                          Passport: ${worker.passportNumber}
                          Passport Expiry: ${worker.passportExpiry}
                          Education: ${worker.education}
                          Experience: ${worker.experience}
                          Skills: ${worker.skills}
                          Preferred Country: ${worker.preferredCountry}
                          Phone: ${worker.phone}
                          Email: ${worker.email}
                          Address: ${worker.address}
                          Job Category: ${worker.jobCategory}
                          Message: ${worker.message || 'N/A'}
                        `)}
                        className="text-blue-600 text-sm hover:underline"
                      >
                        View
                      </button>
                      
                      {/* Download PDF Button */}
                      <button
                        onClick={() => handleDownloadPDF(worker)}
                        className="text-[#c9a84c] text-sm hover:underline flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        </svg>
                        PDF
                      </button>
                      
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(worker.id)}
                        className="text-red-600 text-sm hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WorkersManager;