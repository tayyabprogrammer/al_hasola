import React, { useState } from 'react';
import { addJob, updateJob, deleteJob } from '../firebase/services';

const JobsManager = ({ jobs, refreshData }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    country: '',
    salary: '',
    description: '',
    requirements: '',
    urgency: 'Normal'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const requirementsArray = formData.requirements.split(',').map(r => r.trim());
    
    let result;
    if (editingJob) {
      result = await updateJob(editingJob.id, { ...formData, requirements: requirementsArray });
    } else {
      result = await addJob({ ...formData, requirements: requirementsArray });
    }
    
    if (result.success) {
      setShowForm(false);
      setEditingJob(null);
      setFormData({ title: '', category: '', country: '', salary: '', description: '', requirements: '', urgency: 'Normal' });
      refreshData();
    } else {
      alert('Error: ' + result.error);
    }
    setLoading(false);
  };

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      const result = await deleteJob(jobId);
      if (result.success) refreshData();
      else alert('Error: ' + result.error);
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      category: job.category,
      country: job.country,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements?.join(', ') || '',
      urgency: job.urgency || 'Normal'
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-['Playfair_Display'] text-[#0a1628]">Manage Jobs</h2>
        <button
          onClick={() => { setShowForm(!showForm); setEditingJob(null); setFormData({ title: '', category: '', country: '', salary: '', description: '', requirements: '', urgency: 'Normal' }); }}
          className="bg-[#c9a84c] text-[#0a1628] px-4 py-2 rounded-lg font-semibold hover:bg-[#e8c96a] transition"
        >
          {showForm ? 'Cancel' : '+ Add New Job'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-semibold mb-4">{editingJob ? 'Edit Job' : 'Add New Job'}</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} className="border rounded-lg p-2" required />
            <input name="category" placeholder="Category (e.g., Driving, Healthcare)" value={formData.category} onChange={handleChange} className="border rounded-lg p-2" required />
            <input name="country" placeholder="Country" value={formData.country} onChange={handleChange} className="border rounded-lg p-2" required />
            <input name="salary" placeholder="Salary (e.g., SAR 1500-2000)" value={formData.salary} onChange={handleChange} className="border rounded-lg p-2" required />
            <select name="urgency" value={formData.urgency} onChange={handleChange} className="border rounded-lg p-2">
              <option value="Normal">Normal</option>
              <option value="Urgent">Urgent</option>
              <option value="High Demand">High Demand</option>
              <option value="New">New</option>
            </select>
            <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} className="border rounded-lg p-2 md:col-span-2" rows="3" required />
            <textarea name="requirements" placeholder="Requirements (comma separated)" value={formData.requirements} onChange={handleChange} className="border rounded-lg p-2 md:col-span-2" rows="2" required />
            <button type="submit" disabled={loading} className="bg-[#c9a84c] text-[#0a1628] py-2 rounded-lg font-semibold md:col-span-2">
              {loading ? 'Saving...' : (editingJob ? 'Update Job' : 'Add Job')}
            </button>
          </form>
        </div>
      )}

      {/* Jobs Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left text-sm font-semibold">Title</th>
                <th className="p-3 text-left text-sm font-semibold">Category</th>
                <th className="p-3 text-left text-sm font-semibold">Country</th>
                <th className="p-3 text-left text-sm font-semibold">Salary</th>
                <th className="p-3 text-left text-sm font-semibold">Urgency</th>
                <th className="p-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job.id} className="border-t">
                  <td className="p-3 text-sm">{job.title}</td>
                  <td className="p-3 text-sm">{job.category}</td>
                  <td className="p-3 text-sm">{job.country}</td>
                  <td className="p-3 text-sm">{job.salary}</td>
                  <td className="p-3 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      job.urgency === 'Urgent' ? 'bg-green-100 text-green-600' :
                      job.urgency === 'High Demand' ? 'bg-orange-100 text-orange-600' :
                      job.urgency === 'New' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100'
                    }`}>
                      {job.urgency || 'Normal'}
                    </span>
                  </td>
                  <td className="p-3">
                    <button onClick={() => handleEdit(job)} className="text-blue-600 mr-2 text-sm">Edit</button>
                    <button onClick={() => handleDelete(job.id)} className="text-red-600 text-sm">Delete</button>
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

export default JobsManager;