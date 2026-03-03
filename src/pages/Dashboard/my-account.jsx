import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';
import DashboardSidebar from './DashboardSidebar';
import { useNavigate } from 'react-router-dom';
import './my-account.css';

export default function MyAccount() {
  const [user, setUser] = useState(null);
  const [profileForm, setProfileForm] = useState({ fullname: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' | 'error'
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/users/profile', { withCredentials: true })
      .then((res) => {
        setUser(res.data.user);
        setProfileForm({ fullname: res.data.user.fullname, email: res.data.user.email });
      })
      .catch(() => navigate('/login'));
  }, [navigate]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('http://localhost:5000/api/users/update-profile', profileForm, {
        withCredentials: true,
      });
      setMessage('Profile updated successfully.');
      setMessageType('success');
    } catch (err) {
      setMessage('Failed to update profile.');
      setMessageType('error');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('New passwords do not match.');
      setMessageType('error');
      return;
    }

    try {
      await axios.put(
        'http://localhost:5000/api/users/change-password',
        {
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        },
        { withCredentials: true }
      );

      setMessage('Password changed successfully.');
      setMessageType('success');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setMessage('Failed to change password.');
      setMessageType('error');
    }
  };

  return (
    <div className="dashboard">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-content-wrapper">
          <header className="dashboard-header">
            <h1>My Account</h1>
            <div className="user-info">
              <FaUser className="user-icon" />
              <span>Welcome, {user?.fullname}!</span>
            </div>
          </header>

          {message && (
            <p className={`feedback-message ${messageType === 'success' ? 'success-message' : 'error-message'}`}>
              {message}
            </p>
          )}

          <div className="account-section">
            <h2>Edit Profile</h2>
            <form onSubmit={handleProfileSubmit} className="form-section">
              <label>
                Full Name:
                <input
                  type="text"
                  value={profileForm.fullname}
                  onChange={(e) => setProfileForm({ ...profileForm, fullname: e.target.value })}
                  required
                />
              </label>
              <label>
                Email:
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  required
                />
              </label>
              <button type="submit">Update Profile</button>
            </form>
          </div>

          <div className="account-section">
            <h2>Change Password</h2>
            <form onSubmit={handlePasswordSubmit} className="form-section">
              <label>
                Current Password:
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  required
                />
              </label>
              <label>
                New Password:
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  required
                />
              </label>
              <label>
                Confirm New Password:
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  required
                />
              </label>
              <button type="submit">Change Password</button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
