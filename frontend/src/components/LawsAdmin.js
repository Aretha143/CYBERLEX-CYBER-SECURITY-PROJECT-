import React, { useState, useEffect } from 'react';

import axios from 'axios';

const LawsAdmin = () => {

const [laws, setLaws] = useState([]);

const [formData, setFormData] = useState({

title: '',
description: '',
category: 'Nepal Cyber Law and Policies'
});

const [editingId, setEditingId] = useState(null);

useEffect(() => {

fetchLaws();
}, []);

const fetchLaws = async () => {

const response = await axios.get('http://localhost:5000/api/laws');
setLaws(response.data);
};

const handleChange = (e) => {

setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {

e.preventDefault();
if (editingId) {
  await axios.put(`http://localhost:5000/api/laws/${editingId}`, formData);
} else {
  await axios.post('http://localhost:5000/api/laws', formData);
}
setFormData({ title: '', description: '', category: '' });
setEditingId(null);
fetchLaws();
};

const handleEdit = (law) => {

setFormData({
  title: law.title,
  description: law.description
});
setEditingId(law._id);
};

const handleDelete = async (id) => {

await axios.delete(`http://localhost:5000/api/laws/${id}`);
fetchLaws();
};

return (

<div>
  <h2>Manage Laws</h2>
  <form onSubmit={handleSubmit}>
    <div>
      <label>Title: </label>
      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />
    </div>
    <div>
      <label>Description: </label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        required
      />
    </div>
  <div>
    <label>Category: </label>
    <select
      name="category"
      value={formData.category}
      onChange={handleChange}
      required
    >
      <option value="Nepal Cyber Law and Policies">Nepal Cyber Law and Policies</option>
      <option value="Other">Other</option>
    </select>
  </div>
    <button type="submit">{editingId ? 'Update' : 'Add'}</button>
  </form>
  <div>
    <h3>Laws List</h3>
    {laws.map(law => (
      <div key={law._id}>
        <h4>{law.title}</h4>
        <p>{law.description}</p>
        <p><strong>Category:</strong> {law.category}</p>
        <button onClick={() => handleEdit(law)}>Edit</button>
        <button onClick={() => handleDelete(law._id)}>Delete</button>
      </div>
    ))}
  </div>
</div>
);


};

export default LawsAdmin;