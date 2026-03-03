import React from 'react';
import Sidebar from '../components/Sidebar';
import './css/Dashboard.css'
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  // DollarSign,
  Users,
  Utensils,
  PackageSearch,
  Truck,
  MessageSquare,
  Settings,
} from 'lucide-react';

const dashboardCards = [
 
  {
    title: 'Dish Orders',
    description: 'View and manage all Dish orders',
    icon: <ShoppingCart className="text-white w-6 h-6" />,
    color: 'bg-green-600',
    link: '/admin/dish-orders',
  },
  {
    title: 'Package Orders',
    description: 'View and manage all Package orders',
    icon: <ShoppingCart className="text-white w-6 h-6" />,
    color: 'bg-orange-500',
    link: '/admin/orders',
  },
  {
    title: 'Customers',
    description: 'See all registered users',
    icon: <Users className="text-white w-6 h-6" />,
    color: 'bg-blue-500',
    link: '/admin/users'
  },
  {
    title: 'Dishes',
    description: 'Manage your food items',
    icon: <Utensils className="text-white w-6 h-6" />,
    color: 'bg-purple-600',
    link: '/admin/dishes'
  },
  {
    title: 'Packages',
    description: 'Edit or add meal packages',
    icon: <PackageSearch className="text-white w-6 h-6" />,
    color: 'bg-pink-500',
    link: '/admin/packages'
  },
  {
    title: 'Deliveries',
    description: 'Assign and track deliveries',
    icon: <Truck className="text-white w-6 h-6" />,
    color: 'bg-yellow-500',
    link: '/admin/deliveries'
  },
  {
    title: 'Messages',
    description: 'Handle customer inquiries',
    icon: <MessageSquare className="text-white w-6 h-6" />,
    color: 'bg-red-500',
    link: '/admin/messages'
  },
  {
    title: 'Settings',
    description: 'Manage system configurations',
    icon: <Settings className="text-white w-6 h-6" />,
    color: 'bg-gray-700',
    link: '/admin/settings'
  },
];


export default function Dashboard() {
  
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {dashboardCards.map((card, index) => (
              <Link to={card.link} key={index}>
                <div
                  className={`rounded-xl shadow-md p-5 cursor-pointer hover:scale-105 transition-transform ${card.color}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-semibold text-white">{card.title}</h2>
                    <div className="bg-white bg-opacity-20 p-2 rounded-full">
                      {card.icon}
                    </div>
                  </div>
                  <p className="text-sm text-white opacity-80">{card.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
