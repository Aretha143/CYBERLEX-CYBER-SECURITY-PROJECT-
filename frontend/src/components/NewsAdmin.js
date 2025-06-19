import React, { useState, useEffect } from 'react';

import axios from 'axios';

const NewsAdmin = () => {

const [news, setNews] = useState([]);

const [formData, setFormData] = useState({

title: '',
summary: '',
content: ''
});

const [editingId, setEditingId] = useState(null);

useEffect(() => {

fetchNews();
}, []);

const fetchNews = async () => {

const response = await axios.get('http://localhost:5000/api/news');
setNews(response.data);
};

const handleChange = (e) => {

setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {

e.preventDefault();
if (editingId) {
  await axios.put(`http://localhost:5000/api/news/${editingId}`, formData);
} else {
  await axios.post('http://localhost:5000/api/news', formData);
}
setFormData({ title: '', summary: '', content: '' });
setEditingId(null);
fetchNews();
};

const handleEdit = (newsItem) => {

setFormData({
  title: newsItem.title,
  summary: newsItem.summary,
  content: newsItem.content
});
setEditingId(newsItem._id);
};

const handleDelete = async (id) => {

await axios.delete(`http://localhost:5000/api/news/${id}`);
fetchNews();
};

return (

<div>
  <h2>Manage News</h2>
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
      <label>Summary: </label>
      <input
        type="text"
        name="summary"
        value={formData.summary}
        onChange={handleChange}
        required
      />
    </div>
    <div>
      <label>Content: </label>
      <textarea
        name="content"
        value={formData.content}
        onChange={handleChange}
        required
      />
    </div>
    <button type="submit">{editingId ? 'Update' : 'Add'}</button>
  </form>
  <div>
    <h3>News List</h3>
    {news.map(item => (
      <div key={item._id}>
        <h4>{item.title}</h4>
        <p>{item.summary}</p>
        <p>{item.date && new Date(item.date).toLocaleDateString()}</p>
        <button onClick={() => handleEdit(item)}>Edit</button>
        <button onClick={() => handleDelete(item._id)}>Delete</button>
      </div>
    ))}
  </div>
</div>
);

};

export default NewsAdmin;