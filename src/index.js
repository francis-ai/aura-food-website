import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// import AdminApp from './AdminApp';

import { library } from '@fortawesome/fontawesome-svg-core';
import { faMotorcycle, faClock, faUtensils } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

// Add icons to library
library.add(faMotorcycle, faClock, faUtensils, faFacebook, faTwitter, faInstagram);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    {/* <AdminApp /> */}
  </React.StrictMode>
);

