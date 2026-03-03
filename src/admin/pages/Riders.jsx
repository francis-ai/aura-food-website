import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

export default function Riders() {
  const [riders, setRiders] = useState([]);
  const [selectedKyc, setSelectedKyc] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
 

  useEffect(() => {
    fetchRiders();
  }, []);

  const fetchRiders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/riders');
      setRiders(response.data.data || response.data || []);
    } catch (error) {
      console.error('Error fetching riders:', error);
    }
  };

  const viewKyc = async (riderId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/admin/rider-kyc/${riderId}`);
      setSelectedKyc({
        ...response.data.data,
        message: response.data.data.message || '', // ensure message is editable
      });
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching KYC details:', error);
    }
  };

  const submitStatusUpdate = async () => {
    if (!selectedKyc?.rider_id) {
      setMessage('Invalid rider ID.');
      setMessageType('error');
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/admin/update-rider-kyc-status/${selectedKyc.rider_id}`, {
        status: selectedKyc.status,
        message: selectedKyc.message || '',
      });
      setMessage('KYC status updated successfully.');
      setMessageType('success');
      setShowModal(false);
      fetchRiders();
    } catch (error) {
      console.error('Error updating status:', error);
      setMessage('Failed to update status.');
      setMessageType('error');
    }
  };

  const handleVerification = async (riderId, status) => {
    try {
      const response = await axios.put(`http://localhost:5000/api/admin/verify-rider/${riderId}`, {
        verification_status: status,
      });

      if (response.data.success) {
        setRiders((prev) =>
          prev.map((r) =>
            r.id === riderId ? { ...r, verification_status: status } : r
          )
        );
      } else {
        console.error('Update failed:', response.data.message);
      }
    } catch (err) {
      console.error('Error updating verification status:', err);
    }
  };




  return (
    <div className="admin-container flex">
      <Sidebar />
      <div className="main-content p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Riders Management</h1>
        </div>

        {/* Success/Error Message */}
        {message && (
          <div
            className={`mb-4 p-3 rounded ${
              messageType === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {message}
          </div>
        )}

        {riders.length === 0 ? (
          <p className="text-gray-600">No riders found.</p>
        ) : (
          <table className="min-w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {riders.map((rider, index) => (
                <tr key={rider.id || index} className="border-t">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{rider.name}</td>
                  <td className="py-2 px-4">{rider.email}</td>
                  <td className="py-2 px-4">{rider.phone}</td>
                  <td className="py-2 px-4">
                    {rider.verification_status === 'verified' ? (
                      <button className="bg-green-600 text-white px-3 py-1 rounded cursor-default">
                        Verified
                      </button>
                    ) : (
                      <>
                        <button
                          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                          onClick={() => handleVerification(rider.id, 'verified')}
                        >
                          Pending
                        </button>
                        <p className="text-xs text-gray-600 mt-1">Tap to get rider verified</p>
                      </>
                    )}
                  </td>


                  <td className="py-2 px-4">
                    <button
                      className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                      onClick={() => viewKyc(rider.id)}
                    >
                      View KYC Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}


        {/* Modal */}
        {showModal && selectedKyc && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-3xl relative max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">KYC Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><strong>Name:</strong> {selectedKyc.name}</div>
                <div><strong>Email:</strong> {selectedKyc.email}</div>
                <div><strong>Phone:</strong> {selectedKyc.phone}</div>
                <div><strong>Age:</strong> {selectedKyc.age}</div>
                <div><strong>Address:</strong> {selectedKyc.address}</div>
                <div><strong>State:</strong> {selectedKyc.state_of_origin}</div>
                <div><strong>Nationality:</strong> {selectedKyc.nationality}</div>
                <div><strong>NIN:</strong> {selectedKyc.nin}</div>
                <div><strong>ID Type:</strong> {selectedKyc.id_type}</div>
                <div><strong>Current Status:</strong> {selectedKyc.status}</div>
                <div><strong>Guarantor name 1:</strong><br></br> {selectedKyc.guarantor1_name}</div>
                <div><strong>Guarantor Email 1:</strong> <br></br>{selectedKyc.guarantor1_email}</div>
                <div><strong>Guarantor Address 1:</strong><br></br> {selectedKyc.guarantor1_address}</div>
                <div><strong>Guarantor Relationship 1:</strong> <br></br>{selectedKyc.guarantor1_relationship}</div>
                <div><strong>Guarantor name 2:</strong> <br></br>{selectedKyc.guarantor2_name}</div>
                <div><strong>Guarantor Email 2:</strong><br></br> {selectedKyc.guarantor2_email}</div>
                <div><strong>Guarantor Address 2:</strong> <br></br>{selectedKyc.guarantor2_address}</div>
                <div><strong>Guarantor Relationship 2:</strong> <br></br>{selectedKyc.guarantor2_relationship}</div>
                <div>
                  <strong>ID Image:</strong><br />
                  <img src={`http://localhost:5000/uploads/kyc/${selectedKyc.id_image}`} alt="ID" className="w-32 mt-1" />
                </div>
                <div>
                  <strong>Personal Image:</strong><br />
                  <img src={`http://localhost:5000/uploads/kyc/${selectedKyc.personal_image}`} alt="Profile" className="w-32 mt-1" />
                </div>
              </div>


              {/* Status & Message Update */}
              <div className="mt-6">
                <label className="block font-semibold mb-1">Update Status:</label>
                <select
                  className="w-full border rounded p-2 mb-4"
                  value={selectedKyc.status}
                  onChange={(e) => setSelectedKyc({ ...selectedKyc, status: e.target.value })}
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>

                <label className="block font-semibold mb-1">Admin Message:</label>
                <textarea
                  rows={2}
                  className="w-full border rounded p-2"
                  placeholder="Write your comment or reason for rejection..."
                  value={selectedKyc.message}
                  onChange={(e) => setSelectedKyc({ ...selectedKyc, message: e.target.value })}
                />

                <div className="flex mt-4 justify-end">
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={submitStatusUpdate}
                  >
                    Submit
                  </button>
                  <button
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 ml-4"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
