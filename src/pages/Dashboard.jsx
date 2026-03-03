import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  FaListAlt, 
  FaMoneyBillWave, 
  FaTruck, 
  // FaStar, 
  FaUser 
} from 'react-icons/fa';
import './Dashboard.css';
import DashboardSidebar from './Dashboard/DashboardSidebar';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [activePlan, setActivePlan] = useState(null);


  // Fetch session user
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        console.error('❌ Session check failed:', err);
        setError('Not logged in');
      });
  }, []);

  useEffect(() => {
    const fetchSubscription = async () => {
      if (user?.id) {
        const res = await axios.get(`http://localhost:5000/api/users/subscription/${user.id}`);
        if (res.data.active) {
          setActivePlan(res.data.subscription);
        }
      }
    };
    fetchSubscription();
  }, [user]);


  // Fetch dashboard summary
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/dashboard-summary', { withCredentials: true })
      .then(res => setSummary(res.data))
      .catch(err => {
        console.error('❌ Failed to fetch dashboard summary:', err);
        setError('Failed to load dashboard summary');
      });
  }, []);

  const summaryData = summary ? [
    { id: 1, title: 'Total Orders', value: summary.totalOrders, icon: <FaListAlt /> },
    { id: 2, title: 'Total Spent', value: `₦${summary.totalSpent.toLocaleString()}`, icon: <FaMoneyBillWave /> },
    { id: 3, title: 'Pending Orders', value: summary.pendingOrders, icon: <FaTruck /> },
    // { id: 4, title: 'Reward Points', value: summary.rewardPoints, icon: <FaStar /> },
  ] : [];

  if (error) return <p style={{ padding: '2rem' }}>{error}</p>;
  if (!user || !summary) return <p style={{ padding: '2rem' }}>Loading dashboard...</p>;

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <h1>Customer Dashboard</h1>
          <div className="header-right">
            <div className="user-info">
              <FaUser className="user-icon" />
              <span>Welcome, {user.fullname}!</span>
            </div>
          </div>
        </header>

        {activePlan && (
          <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-700">
              You are currently subscribed to the <strong>{activePlan.plan_name}</strong> plan.
              <br />
              Expires on: <strong>{new Date(activePlan.expiry_date).toLocaleDateString()}</strong>
            </p>
          </div>
        )}


        {/* Content */}
        <section className="dashboard-content">
          {/* Summary Cards */}
          <div className="summary-cards">
            {summaryData.map((item) => (
              <div key={item.id} className="card">
                <div className="card-icon">{item.icon}</div>
                <div className="card-info">
                  <h3>{item.title}</h3>
                  <p>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder Charts Section */}
          <div className="charts-section">
            <div className="chart card">
              <h3>Spending Overview</h3>
              <div className="chart-placeholder">[Chart Placeholder]</div>
            </div>
            <div className="chart card">
              <h3>Order History Trends</h3>
              <div className="chart-placeholder">[Chart Placeholder]</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
