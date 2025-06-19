import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import axios from 'axios';

const LawsList = () => {

const [laws, setLaws] = useState([]);
const [visibleLawId, setVisibleLawId] = useState(null);
const navigate = useNavigate();

useEffect(() => {

const fetchLaws = async () => {
  const response = await axios.get('http://localhost:5000/api/laws');
  setLaws(response.data);
};
fetchLaws();
}, []);

const toggleDescription = (id) => {
  if (visibleLawId === id) {
    setVisibleLawId(null);
  } else {
    setVisibleLawId(id);
  }
};

return (

<div>
  <h1>Cyber Laws in Nepal (Simplified)</h1>
  <button 
    onClick={() => navigate('/cyber-law-policies')} 
    style={{ marginBottom: '1rem', padding: '0.5rem 1rem', cursor: 'pointer' }}
  >
    Cyber Law and Policies in Nepal
  </button>
  {laws.map(law => (
    <div key={law._id}>
      <h3 style={{cursor: 'pointer', color: 'blue'}} onClick={() => toggleDescription(law._id)}>{law.title}</h3>
      {visibleLawId === law._id && <p>{law.description}</p>}
    </div>
  ))}
</div>
);

};

export default LawsList;
