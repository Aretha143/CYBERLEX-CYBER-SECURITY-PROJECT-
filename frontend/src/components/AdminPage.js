import React, { useState } from 'react';

import NewsAdmin from './NewsAdmin';

import LawsAdmin from './LawsAdmin';

const AdminPage = () => {

const [activeTab, setActiveTab] = useState('news');

return (

<div>
  <h1>Admin Dashboard</h1>
  <div>
    <button onClick={() => setActiveTab('news')}>Manage News</button>
    <button onClick={() => setActiveTab('laws')}>Manage Laws</button>
  </div>
  {activeTab === 'news' ? <NewsAdmin /> : <LawsAdmin />}
</div>
);

};

export default AdminPage;