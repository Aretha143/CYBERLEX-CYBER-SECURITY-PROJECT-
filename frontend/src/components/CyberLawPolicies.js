import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CyberLawPolicies = ({ isAdmin }) => {
  const navigate = useNavigate();
  const [laws, setLaws] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });

  const fetchLaws = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/laws?category=Nepal Cyber Law and Policies');
      setLaws(response.data);
    } catch (error) {
      console.error('Error fetching laws:', error);
    }
  };

  useEffect(() => {
    fetchLaws();
  }, []);

  const handleEdit = (law) => {
    setFormData({ title: law.title, description: law.description, id: law._id });
    setEditMode(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      if (formData.id) {
        await axios.put(`http://localhost:5000/api/laws/${formData.id}`, {
          title: formData.title,
          description: formData.description,
          category: 'Nepal Cyber Law and Policies'
        });
      } else {
        await axios.post('http://localhost:5000/api/laws', {
          title: formData.title,
          description: formData.description,
          category: 'Nepal Cyber Law and Policies'
        });
      }
      setEditMode(false);
      setFormData({ title: '', description: '' });
      fetchLaws();
    } catch (error) {
      console.error('Error saving law:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this law?')) {
      try {
        await axios.delete(`http://localhost:5000/api/laws/${id}`);
        fetchLaws();
      } catch (error) {
        console.error('Error deleting law:', error);
      }
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData({ title: '', description: '' });
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '800px', margin: 'auto' }}>
      <h2>Cyber Law and Policies in Nepal</h2>
      {!editMode && (
        <>
          {laws.length === 0 ? (
            <p>No content available.</p>
          ) : (
            laws.map((law) => (
              <div key={law._id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                <h3>{law.title}</h3>
                <p style={{ whiteSpace: 'pre-wrap' }}>{law.description}</p>
                {isAdmin && (
                  <>
                    <button onClick={() => handleEdit(law)} style={{ marginRight: '1rem' }}>Edit</button>
                    <button onClick={() => handleDelete(law._id)} style={{ backgroundColor: '#f44336', color: 'white' }}>Delete</button>
                  </>
                )}
              </div>
            ))
          )}
          <div style={{ marginTop: '1rem' }}>
            <button onClick={() => navigate(-1)}>Back</button>
          </div>
        </>
      )}
      {editMode && (
        <>
          <div>
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
            />
          </div>
          <div>
            <label>Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={10}
              style={{ width: '100%', padding: '0.5rem' }}
            />
          </div>
          <div style={{ marginTop: '1rem' }}>
            <button onClick={handleSave} style={{ marginRight: '1rem' }}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CyberLawPolicies;
