import React, { useState, useEffect } from 'react';

import axios from 'axios';

const NewsList = () => {

const [news, setNews] = useState([]);

useEffect(() => {

const fetchNews = async () => {
  const response = await axios.get('http://localhost:5000/api/news');
  setNews(response.data);
};
fetchNews();
}, []);

return (

<div>
  <h1>Cyber Crime News in Nepal</h1>
  {news.map(article => (
    <div key={article._id}>
      <h3>{article.title}</h3>
      <p><em>{new Date(article.date).toLocaleDateString()}</em></p>
      <p>{article.summary}</p>
      <p>{article.content}</p>
    </div>
  ))}
</div>
);

};

export default NewsList;