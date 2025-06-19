import './App.css';
import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';




const sendToChatGPT = async (messages) => {
  try {
    const res = await axios.post('http://localhost:4000/api/chat', { messages });
    return res.data.reply;
  } catch (err) {
    console.error('🛑 Proxy error:', err.response?.data || err.message);
    return '⚠️ Sorry, I couldn\'t fetch a response. Try again.';
  }
};

function Chatbot({ t, language }) {
  const chatbotTexts = t.chatbot || {
    send: 'Send',
    title: 'Cyber Law Nepal Chatbot',
    welcomeMessage: 'Hello! How can I help you?',
    placeholder: 'Ask me anything about Cyber Law in Nepal...',
  };

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: chatbotTexts.welcomeMessage,
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: input.trim(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');

    setMessages((prev) => [
      ...prev,
      { id: Date.now() + 1, sender: 'bot', text: 'Typing...' },
    ]);

    const apiMessages = updatedMessages.map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text,
    }));

    const botReply = await sendToChatGPT(apiMessages);

    setMessages((prev) => [
      ...prev.slice(0, -1),
      { id: Date.now() + 2, sender: 'bot', text: botReply },
    ]);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1000,
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: '#2563eb',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          fontSize: 24,
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        }}
        aria-label="Toggle Chatbot"
      >
        {open ? '×' : '💬'}
      </button>
      {open && (
        <div
          style={{
            position: 'fixed',
            bottom: 90,
            right: 20,
            width: 320,
            height: 480,
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              padding: 15,
              backgroundColor: '#2563eb',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>{t.chatbot?.title || 'Cyber Law Nepal Chatbot'}</span>

            <button
              onClick={() => setOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: 20,
                cursor: 'pointer',
              }}
              aria-label="Close Chatbot"
            >
              ×
            </button>
          </div>
          <div
            style={{
              flex: 1,
              padding: 10,
              overflowY: 'auto',
              backgroundColor: '#f0f4ff',
            }}
            aria-live="polite"
            aria-atomic="true"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  maxWidth: '80%',
                  marginBottom: 8,
                  padding: 8,
                  borderRadius: 10,
                  backgroundColor: msg.sender === 'user' ? '#2563eb' : '#e0e7ff',
                  color: msg.sender === 'user' ? 'white' : 'black',
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                }}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{ padding: 10, borderTop: '1px solid #ccc', backgroundColor: '#fff' }}
          >
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={t.chatbot?.placeholder || 'Ask me anything about Cyber Law in Nepal...'}
              rows={2}
              style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #ccc', resize: 'none' }}
            />
            <button
              type="submit"
              disabled={!input.trim()}
              style={{
                marginTop: 8,
                padding: '10px 15px',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                width: '100%',
                cursor: input.trim() ? 'pointer' : 'not-allowed',
              }}
            >
              {t.chatbot.send}
            </button>
          </form>
        </div>
      )}
    </>
  );
}







const translations = {
  en: {
    home: 'Home',
    laws: 'Laws',
    news: 'News',
    about: 'About',
    report: 'report',
    admin: 'Admin',
    logout: 'Logout',
    heroTitle1: "Understanding Nepal's",
    heroTitle2: 'Cybersecurity Laws',
    heroText: "Simplified explanations of Nepal's cyber legislation for students and professionals.",
    exploreLaws: 'Explore Cyber Laws',
    latestNews: 'Latest News',
    recentLaws: 'Latest Laws',
    recentNews: 'Recent News',
    addLaw: 'Add Law',
    addNews: 'Add News',
    lawTitle: 'Law Title',
    lawContent: 'Law Content',
    newsTitle: 'News Title',
    newsContent: 'News Content',
    adminLogin: 'Admin Login',
    id: 'ID',
    password: 'Password',
    login: 'Login',
    adminPanel: 'Admin Panel',
    allLaws: 'All Laws',
    allNews: 'All News',
    justNow: 'Just Now',
    missionHeading: 'About CyberLex Nepal',
    missionText1:
      "CyberLex Nepal was founded by cybersecurity students from Softwarica College of IT and E-commerce. CyberLex Nepal is an educational platform dedicated to increasing awareness, transparency, and access to information regarding Cyber Laws and Policies in Nepal..",
    missionText2:
      'Our Mission: To empower individuals, students, businesses, and legal professionals by providing clear, up-to-date insights into Nepal’s evolving digital legislation. Why CyberLex?: With the rise of digital crimes, privacy issues, and cyber fraud, it’s essential to understand your rights and responsibilities. CyberLex bridges the gap between the law and the layman.',
  

    invalidCredentials: 'Invalid credentials',
    changeUserPass: 'Change Username and Password',
    currentPassword: 'Current Password',
    newUsername: 'New Username',
    newPassword: 'New Password',
    confirmPassword: 'Confirm New Password',
    updateCredentials: 'Update Credentials',
    credentialUpdateSuccess: 'Credentials updated successfully.',
    passwordMismatch: 'New passwords do not match.',
    incorrectCurrentPassword: 'Current password is incorrect.',
    pleaseFillAllFields: 'Please fill all fields.',
    refreshNews: 'Refresh News',
    loading: 'Loading...',
    fetchError: 'Failed to fetch news. Please try again.',
    cybercrimeInfo: 'About Cybercrime',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    noContent: 'No content available.',
    chatTitle: 'Cyber Law Nepal Chatbot',
    chatPlaceholder: 'Ask me anything about Cyber Law in Nepal...',
    translateToNepali: 'Translate to Nepali',
    translateToEnglish: 'Translate to English',
    chatbot: {
      title: 'Cyber Law Nepal Chatbot',
      send: 'Send',
      welcomeMessage: 'Hello! How can I help you?',
      placeholder: 'Ask me anything about Cyber Law in Nepal...',
    }
    
  },
  
  np: {
    home: 'गृहपृष्ठ',
    laws: 'कानूनहरू',
    news: 'समाचार',
    about: 'बारेमा',
    admin: 'प्रशासन',
    logout: 'बाहिर निस्कनुहोस्',
    heroTitle1: 'नेपालका',
    heroTitle2: 'साइबर सुरक्षा कानूनहरू',
    heroText: 'विद्यार्थी र पेशेवरहरूको लागि नेपालको साइबर कानुनहरूको सरलीकृत व्याख्या।',
    exploreLaws: 'साइबर कानून हेर्नुहोस्',
    latestNews: 'ताजा समाचार',
    recentLaws: 'भर्खरका कानूनहरू',
    recentNews: 'भर्खरका समाचारहरू',
    addLaw: 'कानून थप्नुहोस्',
    addNews: 'समाचार थप्नुहोस्',
    lawTitle: 'कानून शीर्षक',
    lawContent: 'कानून सामग्री',
    newsTitle: 'समाचार शीर्षक',
    newsContent: 'समाचार सामग्री',
    adminLogin: 'प्रशासन लगइन',
    id: 'आईडी',
    password: 'पासवर्ड',
    login: 'लगइन',
    adminPanel: 'प्रशासन प्यानल',
    allLaws: 'सबै कानूनहरू',
    allNews: 'सबै समाचारहरू',
    justNow: 'अहिले',
    missionHeading: 'साइबर कानुन सरल बनाउने हाम्रो लक्ष्य',
    missionText1: 'CyberLex नेपाल साइबर सुरक्षा र कानूनका विद्यार्थीहरूले स्थापना गरेका हुन्...',
    missionText2: 'हाम्रो प्लेटफर्मले जटिल कानुनी भाषालाई सरल बनाउँछ...',
    invalidCredentials: 'गलत लगइन विवरणहरू',
    changeUserPass: 'प्रयोगकर्तानाम र पासवर्ड परिवर्तन गर्नुहोस्',
    currentPassword: 'हालको पासवर्ड',
    newUsername: 'नयाँ प्रयोगकर्तानाम',
    newPassword: 'नयाँ पासवर्ड',
    confirmPassword: 'नयाँ पासवर्ड पुष्टि गर्नुहोस्',
    updateCredentials: 'प्रमाणपत्र अद्यावधिक गर्नुहोस्',
    credentialUpdateSuccess: 'प्रमाणपत्र सफलतापूर्वक अद्यावधिक गरियो।',
    passwordMismatch: 'नयाँ पासवर्डहरू मेल खाँदैनन्।',
    incorrectCurrentPassword: 'हालको पासवर्ड गलत छ।',
    pleaseFillAllFields: 'कृपया सबै क्षेत्रहरू भर्नुहोस्।',
    refreshNews: 'समाचार पुनः ताजा गर्नुहोस्',
    loading: 'लोड हुँदैछ...',
    fetchError: 'समाचार ल्याउन असफल भयो। कृपया पुनः प्रयास गर्नुहोस्।',
    cybercrimeInfo: 'साइबर क्राइमको बारेमा',
    edit: 'सम्पादन गर्नुहोस्',
    delete: 'मेटाउनुहोस्',
    save: 'सेभ गर्नुहोस्',
    cancel: 'रद्द गर्नुहोस्',
    noContent: 'कुनै सामग्री उपलब्ध छैन।',
    chatTitle: 'साइबर कानून नेपाल च्याटबोट',
    chatPlaceholder: 'नेपालको साइबर कानून सम्बन्धी केही सोध्नुहोस्...',
    translateToNepali: 'नेपालीमा अनुवाद गर्नुहोस्',
    translateToEnglish: 'अंग्रेजीमा अनुवाद गर्नुहोस्',
    chatbot: {
      title: 'Cyber Law Nepal Chatbot',
      send: 'Send',
      welcomeMessage: 'Hello! How can I help you?',
      placeholder: 'Ask me anything about Cyber Law in Nepal...',
    }
    
  },
};

function Footer() {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#cbd5e1', padding: '2rem 1rem', marginTop: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {/* Left Section */}
        <div style={{ flex: '1 1 200px', marginBottom: '1.5rem' }}>
          <h2 style={{ color: '#f87171' }}>
            <span style={{ backgroundColor: '#ef4444', borderRadius: '0.375rem', padding: '0.25rem 0.5rem', marginRight: '0.5rem' }}></span>
            Cyber<span style={{ color: '#f87171' }}>Nepal</span>
          </h2>
          <p style={{ marginTop: '1rem' }}>
            Simplifying cybersecurity legislation for students and professionals in Nepal. Educational resource maintained by cybersecurity students.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <span className="material-icons" style={{ fontSize: '28px', color: '#ef4444' }}>code</span>
            <span className="material-icons" style={{ fontSize: '28px', color: '#ef4444' }}>groups</span>
            <span className="material-icons" style={{ fontSize: '28px', color: '#ef4444' }}>menu_book</span>
            <span className="material-icons" style={{ fontSize: '28px', color: '#ef4444' }}>smart_display</span>
          </div>
        </div>

        {/* Center Section */}
        <div style={{ flex: '1 1 100px', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'white', marginBottom: '1rem' }}>Resources</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="https://notarynepal.com/blog/punishment-for-cyber-crime-in-nepal" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Cyber Law Handbook</a></li>
            <li><a href="https://www.fiscalnepal.com/2025/06/15/20715/govt-registers-information-technology-and-cyber-security-bill-in-parliament/" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Legislative Updates</a></li>
            <li><a href="https://legaloffice.com.np/" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Legal Practice Resources</a></li>
            <li><a href="https://www.nepallawyer.com/blog/complete-guide-to-studying-law-in-nepal-universities-degrees-career-path" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Student Guidance</a></li>
            <li><a href="https://www.researchgate.net/publication/368306858_Cyber_Laws_and_Policies_in_Nepal" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Teaching Materials</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div style={{ flex: '1 1 50px', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="https://mocit.gov.np/" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ MoCIT Portal</a></li>
            <li><a href="https://cyberbureau.nepalpolice.gov.np/" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Nepal Police Cyber Bureau</a></li>
            <li><a href="https://supremecourt.gov.np/web/index.php/index" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Supreme Court Decisions</a></li>
            <li><a href="https://csrinepal.org.np/" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Digital Security Resources</a></li>
            <li><a href="https://na.parliament.gov.np/en/acts-codes" target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>➤ Current Legislation Texts</a></li>
          </ul>
        </div>
      </div>

      <hr style={{ margin: '2rem 0', borderColor: '#334155' }} />

      <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.875rem' }}>
        © 2023 CyberLex Nepal | Developed by Cybersecurity Students <br />
        For educational purposes only | Contact: mnshnewa@gmail.com
        | Softwarica College of IT and E-Commerce
      </div>
    </footer>
  );
}



function Header({ isLoggedIn, setIsLoggedIn, language, setLanguage, t }) {
  return (
    <header className="site-header">
      <div className="container header-container">
        <div className="logo">
          <div className="logo-icon">
            <span className="material-icons">security</span>
          </div>
          <div>
            <div className="logo-sub">CyberLex</div>
            <div className="logo-title">
              <div>Cyber</div>
              <div className="highlight">Nepal</div>
            </div>
          </div>
        </div>
        <nav>
          <ul>
            <li>
              <Link to="/">
                <span className="material-icons">home</span> {t.home}
              </Link>
            </li>
        <li>
          <Link to="/laws">
            <span className="material-icons">book</span> {t.laws}
          </Link>
        </li>
        <li>
          <Link to="/cyber-law-policies">
            <span className="material-icons">gavel</span> Law & Policies
          </Link>
        </li>
        <li>
          <Link to="/news">
            <span className="material-icons">article</span> {t.news}
          </Link>
        </li>
        
        <li>
          <a
            href="https://cyberbureau.nepalpolice.gov.np/report-cyber-crime/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-icons">report</span> Cyber Crime Report
          </a>
        </li>
        <li>
          <Link to="/about">
            <span className="material-icons">info</span> {t.about}
          </Link>
        </li>
        <li>
          <Link to="/admin">
            <span className="material-icons">lock</span> {t.admin}
          </Link>
        </li>
            {isLoggedIn && (
              <li>
                <button
                  className="btn logout-btn"
                  onClick={() => {
                    setIsLoggedIn(false);
                    sessionStorage.removeItem('isLoggedIn');
                  }}
                >
                  {t.logout}
                </button>
              </li>
            )}
            <li>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="lang-select"
              >
                <option value="en">English</option>
                <option value="np">नेपाली</option>
              </select>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-badge">
          <span className="material-icons">balance</span> Simplifying Cybersecurity Law
        </div>
        <div className="hero-tags">
          <span>Nepal Legal Framework</span>
          <span>Student Resource</span>
        </div>
        <div className="hero-headline">
          <div style={{ color: '#ffd6d6' }}>{t.heroTitle1}</div>
          <div>{t.heroTitle2}</div>
        </div>
        <p>{t.heroText}</p>
        <div className="hero-buttons">
          <Link to="/laws" className="btn">
            <span className="material-icons">menu_book</span> {t.exploreLaws}
          </Link>
          <Link to="/news" className="btn outline">
            <span className="material-icons">newspaper</span> {t.latestNews}
          </Link>
          
        </div>
      </div>
      <div className="hero-buttons" style={{ marginTop: '1rem' }}>
  <a
    href="https://cyberlex.neocities.org/cyberlex"
    target="_blank"
    rel="noopener noreferrer"
    className="btn bg-red-600 text-white hover:bg-red-700 transition duration-300"
    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
  >
    🚨 Emergency Contacts
  </a>
</div>
      
    </section>
  );
}

function CybercrimeInfo({ content, canEdit, onEdit, onDelete, t }) {
  return (
    <section className="content-section" style={{ position: 'relative' }}>
      <h2>{t.cybercrimeInfo}</h2>
      <p style={{ whiteSpace: 'pre-wrap' }}>{content || t.noContent}</p>
      <p style={{ fontWeight: 'bold', marginTop: '1rem' }}>
      ☎️ Police Control: 100, Toll Free No.: 16600141516
      </p>
      {canEdit && (
        <div style={{ position: 'absolute', top: 10, right: 10 }}>
          <button className="btn outline" style={{ marginRight: 8 }} onClick={onEdit}>
            {t.edit}
          </button>
          <button className="btn outline" onClick={onDelete}>
            {t.delete}
          </button>
        </div>
      )}
    </section>
  );
}

function Home({
  laws,
  news,
  t,
  cybercrimeContent,
  canEditCybercrime,
  onEditCybercrime,
  onDeleteCybercrime,
}) {
  return (
    <>
      <p
        style={{
          fontWeight: 'bold',
          fontSize: '1rem',
          padding: '0.5rem',
          backgroundColor: '#f0f0f0',
          margin: 0,
          textAlign: 'center',
        }}
      >
        📞 Police Control: 100 | Toll Free No.: 16600141516
      </p>
      <Hero t={t} />
      <CybercrimeInfo
        content={cybercrimeContent}
        canEdit={canEditCybercrime}
        onEdit={onEditCybercrime}
        onDelete={onDeleteCybercrime}
        t={t}
      />
      <section className="content-section">
        <h2 className="section-title">{t.recentLaws}</h2>
        <div className="cards-grid">
          {laws.slice(-3).reverse().map((law, i) => (
            <Link to="/laws" key={i} className="law-card clickable-card">
              <div className="law-header">
                <div>
                  <div className="law-type">Admin</div>
                  <div className="law-title">{law.title}</div>
                </div>
                <div className="law-icon">
                  <span className="material-icons">receipt_long</span>
                </div>
              </div>
              <div className="law-body">
                <p>{law.content.slice(0, 100)}...</p>
              </div>
            </Link>
          ))}
        </div>
        <h2 className="section-title">{t.recentNews}</h2>
        <div className="cards-grid">
          {news.slice(-3).reverse().map((item, i) => (
            <Link to="/news" key={i} className="news-card clickable-card">
              <div className="news-content">
                <div className="news-source">{item.source || 'Admin'}</div>
                <h4>{item.title}</h4>
                <p>{item.description?.slice(0, 100) ?? item.content?.slice(0, 100) ?? ''}...</p>
                <div className="news-date">
                  <span className="material-icons">schedule</span> {t.justNow}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function Laws({ laws, t }) {
  return (
    <section className="content-section">
      <h2 className="section-title">{t.laws}</h2>
      <div className="cards-grid">
        {laws.map((law, i) => (
          <div className="law-card" key={i}>
            <div className="law-header">
              <div>
                <div className="law-type">Admin</div>
                <div className="law-title">{law.title}</div>
              </div>
              <div className="law-icon">
                <span className="material-icons">receipt_long</span>
              </div>
            </div>
            <div className="law-body">
              <p>{law.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


function News({ news, t, onRefresh, loading, error }) {
  return (
    <section className="content-section">
      <div
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}
      >
        <h2 className="section-title">{t.news}</h2>
        <button className="btn outline" onClick={onRefresh} disabled={loading}>
          <span className="material-icons">refresh</span> {t.refreshNews}
        </button>
      </div>
      {loading && <p>{t.loading}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div className="cards-grid">
        {news.map((item, i) => (
          <div className="news-card" key={i}>
            <div className="news-content">
              <div className="news-source">{item.source || 'External'}</div>
              <h4>
                <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  {item.title}
                </a>
              </h4>
              <p>{item.description || item.content || ''}</p>
              <div className="news-date">
                <span className="material-icons">schedule</span>{' '}
                {item.publishedAt ? new Date(item.publishedAt).toLocaleString() : ''}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About({ t }) {
  return (
    <section className="about">
      <div className="container about-content">
        <h2>{t.missionHeading}</h2>
        <p>{t.missionText1}</p>
        <p>{t.missionText2}</p>
      </div>
    </section>
  );
}
function Policies({ policies }) {
  return (
    <section className="content-section">
      <h2>Cyber Laws & Policies</h2>
      <div className="cards-grid">
        {policies.map((policy, i) => (
          <div className="law-card" key={i}>
            <div className="law-header">
              <div>
                <div className="law-type">Admin</div>
                <div className="law-title">{policy.title}</div>
              </div>
              <div className="law-icon">
                <span className="material-icons">policy</span>
              </div>
            </div>
            <div className="law-body">
              <p>{policy.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


function AdminLogin({ onLogin, usernameStored, passwordStored, t }) {
  const [id, setId] = useState('');
  const [pass, setPass] = useState('');
  const [attempts, setAttempts] = useState(0);
  const maxAttempts = 3;
  const navigate = useNavigate();

  const handleLogin = () => {
    if (attempts >= maxAttempts) {
      alert('Too many login attempts. Please try again later.');
      return;
    }
    if (!id || !pass) {
      alert('Please enter both ID and Password.');
      return;
    }
    if (id === usernameStored && pass === passwordStored) {
      onLogin(true);
      sessionStorage.setItem('isLoggedIn', 'true');
      navigate('/admin');
    } else {
      setAttempts(prev => prev + 1);
      alert(t.invalidCredentials);
    }
  };

  return (
    <section className="admin-panel container">
      <h2>{t.adminLogin}</h2>
      <input placeholder={t.id} value={id} onChange={e => setId(e.target.value)} />
      <input type="password" placeholder={t.password} value={pass} onChange={e => setPass(e.target.value)} />
      <button className="btn" onClick={handleLogin}>
        {t.login}
      </button>
    </section>
  );
}

function Admin({
  isLoggedIn,
  laws,
  addLaw,
  news,
  addNews,
  removeLaw,
  removeNews,
  username,
  password,
  updateCredentials,
  t,
  cybercrimeContent,
  setCybercrimeContent,
  policies,
  addPolicy,
  removePolicy,

}) {
  const [lawTitle, setLawTitle] = useState('');
  const [lawContent, setLawContent] = useState('');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [cybercrimeEditMode, setCybercrimeEditMode] = useState(false);
  const [cybercrimeTextarea, setCybercrimeTextarea] = useState('');
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [credUpdateMessage, setCredUpdateMessage] = useState('');
  const [cybercrimeMessage, setCybercrimeMessage] = useState('');
  const [policyTitle, setPolicyTitle] = useState('');
  const [policyContent, setPolicyContent] = useState('');


  if (!isLoggedIn) return <Navigate to="/admin-login" />;

  const handleCredentialUpdate = () => {
    setCredUpdateMessage('');
    if (!currentPasswordInput || !newUsername || !newPassword || !confirmNewPassword) {
      setCredUpdateMessage(t.pleaseFillAllFields);
      return;
    }
    if (currentPasswordInput !== password) {
      setCredUpdateMessage(t.incorrectCurrentPassword);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setCredUpdateMessage(t.passwordMismatch);
      return;
    }
    updateCredentials(newUsername, newPassword);
    setCurrentPasswordInput('');
    setNewUsername('');
    setNewPassword('');
    setConfirmNewPassword('');
    setCredUpdateMessage(t.credentialUpdateSuccess);
  };

  const startCybercrimeEdit = () => {
    setCybercrimeTextarea(cybercrimeContent);
    setCybercrimeEditMode(true);
    setCybercrimeMessage('');
  };

  const cancelCybercrimeEdit = () => {
    setCybercrimeTextarea('');
    setCybercrimeEditMode(false);
    setCybercrimeMessage('');
  };

  const saveCybercrimeContent = () => {
    if (cybercrimeTextarea.trim() === '') {
      setCybercrimeMessage(t.pleaseFillAllFields);
      return;
    }
    setCybercrimeContent(cybercrimeTextarea.trim());
    setCybercrimeEditMode(false);
    setCybercrimeMessage(t.credentialUpdateSuccess);
  };

  const deleteCybercrimeContent = () => {
    if (window.confirm('Are you sure you want to delete the cybercrime content?')) {
      setCybercrimeContent('');
      setCybercrimeEditMode(false);
      setCybercrimeTextarea('');
      setCybercrimeMessage('');
    }
  };

  return (
    <section className="admin-panel container" style={{ maxWidth: 800 }}>
      <h2>{t.adminPanel}</h2>

      <div className="admin-form">
        <h3>{t.addLaw}</h3>
        <input value={lawTitle} onChange={e => setLawTitle(e.target.value)} placeholder={t.lawTitle} />
        <textarea value={lawContent} onChange={e => setLawContent(e.target.value)} placeholder={t.lawContent} />
        <button
          className="btn"
          onClick={() => {
            if (lawTitle && lawContent) {
              addLaw({ title: lawTitle, content: lawContent });
              setLawTitle('');
              setLawContent('');
            }
          }}
        >
          {t.addLaw}
        </button>
      </div>

      <div className="admin-form">
        <h3>{t.addNews}</h3>
        <input value={newsTitle} onChange={e => setNewsTitle(e.target.value)} placeholder={t.newsTitle} />
        <textarea value={newsContent} onChange={e => setNewsContent(e.target.value)} placeholder={t.newsContent} />
        <button
          className="btn"
          onClick={() => {
            if (newsTitle && newsContent) {
              addNews({ title: newsTitle, content: newsContent });
              setNewsTitle('');
              setNewsContent('');
            }
          }}
        >
          {t.addNews}
        </button>
      </div>
      <div className="admin-form">
  <h3>Add Cyber Law & Policy</h3>
  <input
    placeholder="Policy Title"
    value={policyTitle}
    onChange={(e) => setPolicyTitle(e.target.value)}
  />
  <textarea
    placeholder="Policy Content"
    value={policyContent}
    onChange={(e) => setPolicyContent(e.target.value)}
  />
  <button
    className="btn"
    onClick={() => {
      if (policyTitle && policyContent) {
        addPolicy({ title: policyTitle, content: policyContent });
        setPolicyTitle('');
        setPolicyContent('');
      }
    }}
  >
    Add Policy
  </button>
</div>


      <div className="admin-form" style={{ position: 'relative' }}>
        <h3>{t.cybercrimeInfo}</h3>
        {cybercrimeEditMode ? (
          <>
            <textarea
              value={cybercrimeTextarea}
              onChange={e => setCybercrimeTextarea(e.target.value)}
              style={{ width: '100%', minHeight: 150, marginBottom: 8 }}
            />
            <button className="btn" onClick={saveCybercrimeContent}>
              {t.save}
            </button>
            <button className="btn outline" style={{ marginLeft: 8 }} onClick={cancelCybercrimeEdit}>
              {t.cancel}
            </button>
            {cybercrimeMessage && (
              <p
                style={{
                  marginTop: 8,
                  color: cybercrimeMessage === t.credentialUpdateSuccess ? 'green' : 'red',
                }}
              >
                {cybercrimeMessage}
              </p>
            )}
          </>
        ) : (
          <>
            <p style={{ whiteSpace: 'pre-wrap' }}>{cybercrimeContent || t.noContent}</p>
            <button className="btn outline" style={{ marginRight: 8 }} onClick={startCybercrimeEdit}>
              {t.edit}
            </button>
            <button className="btn outline" onClick={deleteCybercrimeContent}>
              {t.delete}
            </button>
          </>
        )}
      </div>

      <div className="admin-list">
        <h3>{t.allLaws}</h3>
        {laws.map((law, i) => (
          <div key={i}>
            <b>{law.title}</b> <button onClick={() => removeLaw(i)}>DELETE</button>
          </div>
        ))}
      </div>

      <div className="admin-list">
        <h3>{t.allNews}</h3>
        {news.map((n, i) => (
          <div key={i}>
            <b>{n.title}</b> <button onClick={() => removeNews(i)}>DELETE</button>
          </div>
        ))}
      </div>
      <div className="admin-list">
  <h3>All Cyber Laws & Policies</h3>
  {policies.map((policy, i) => (
    <div key={i}>
      <b>{policy.title}</b> <button onClick={() => removePolicy(i)}>DELETE</button>
    </div>
  ))}
</div>


      <div
        className="admin-form"
        style={{ marginTop: 40, paddingTop: 20, borderTop: '2px solid #ccc' }}
      >
        <h3>{t.changeUserPass}</h3>
        <input
          type="password"
          placeholder={t.currentPassword}
          value={currentPasswordInput}
          onChange={(e) => setCurrentPasswordInput(e.target.value)}
          autoComplete="current-password"
        />
        <input
          placeholder={t.newUsername}
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
          autoComplete="username"
        />
        <input
          type="password"
          placeholder={t.newPassword}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          autoComplete="new-password"
        />
        <input
          type="password"
          placeholder={t.confirmPassword}
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
          autoComplete="new-password"
        />
        <button className="btn" onClick={handleCredentialUpdate}>
          {t.updateCredentials}
        </button>
        {credUpdateMessage && (
          <p
            style={{
              marginTop: 10,
              color:
                credUpdateMessage === t.credentialUpdateSuccess ? 'green' : 'red',
            }}
          >
            {credUpdateMessage}
          </p>
        )}
      </div>
    </section>
  );
}

function App() {
  const storedUsername = localStorage.getItem('adminUsername') || 'admin';
  const storedPassword = localStorage.getItem('adminPassword') || 'cyber123';

  const [username, setUsername] = useState(storedUsername);
  const [password, setPassword] = useState(storedPassword);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🧠 Load persistent content
  const [laws, setLaws] = useState(() => JSON.parse(localStorage.getItem('laws')) || []);
  const [news, setNews] = useState(() => JSON.parse(localStorage.getItem('news')) || []);
  const [policies, setPolicies] = useState(() => JSON.parse(localStorage.getItem('policies')) || []);
  const [cybercrimeContent, setCybercrimeContent] = useState(() => localStorage.getItem('cybercrimeContent') || '');

  // 🌐 Language
  const [languageState, setLanguageState] = useState(() => localStorage.getItem('lang') || 'en');
  const setLanguage = (lang) => {
    localStorage.setItem('lang', lang);
    setLanguageState(lang);
  };
  const t = translations[languageState];

  // 🔁 Loading / Error for News API
  const [loadingNews, setLoadingNews] = useState(false);
  const [newsError, setNewsError] = useState(null);

  // ➕ Add / Remove
  const addLaw = (law) => setLaws([...laws, law]);
  const removeLaw = (index) => setLaws(laws.filter((_, i) => i !== index));

  const addNews = (item) => setNews((prev) => [item, ...prev]);
  const removeNews = (index) => setNews(news.filter((_, i) => i !== index));

  const addPolicy = (policy) => setPolicies([...policies, policy]);
  const removePolicy = (index) => setPolicies(policies.filter((_, i) => i !== index));

  // ✅ Restore login state from session
  useEffect(() => {
    const storedLogin = sessionStorage.getItem('isLoggedIn');
    if (storedLogin === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  // 💾 Persist to localStorage
  useEffect(() => {
    localStorage.setItem('laws', JSON.stringify(laws));
  }, [laws]);

  useEffect(() => {
    localStorage.setItem('news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('policies', JSON.stringify(policies));
  }, [policies]);

  useEffect(() => {
    localStorage.setItem('cybercrimeContent', cybercrimeContent);
  }, [cybercrimeContent]);

  // 🔐 Admin Credential Update
  const updateCredentials = (newUsername, newPassword) => {
    setUsername(newUsername);
    setPassword(newPassword);
    localStorage.setItem('adminUsername', newUsername);
    localStorage.setItem('adminPassword', newPassword);
  };


  const fetchLatestCybercrimeNews = async () => {
    setLoadingNews(true);
    setNewsError(null);
    try {
      const API_KEY = 'bce3cad9cd2844bca2c12c536ea47f74';
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=cybercrime OR cybersecurity OR "cyber security" OR hacking&language=en&sortBy=publishedAt&pageSize=10&apiKey=${API_KEY}`
      );
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (data?.articles) {
        const latestNews = data.articles.map(article => ({
          title: article.title,
          description: article.description,
          content: article.content,
          publishedAt: article.publishedAt,
          source: article.source.name,
          url: article.url,
          urlToImage: article.urlToImage,
        }));
        setNews(latestNews);
      } else {
        setNewsError(t.fetchError);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      setNewsError(t.fetchError);
    } finally {
      setLoadingNews(false);
    }
  };

  useEffect(() => {
    fetchLatestCybercrimeNews();
  }, [languageState]);

  const [canEditCybercrime, setCanEditCybercrime] = useState(false); // Admin only edit capability

  return (
    <Router>
      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        language={languageState}
        setLanguage={setLanguage}
        t={t}
      />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home
                laws={laws}
                news={news}
                t={t}
                cybercrimeContent={cybercrimeContent}
                canEditCybercrime={false}
                
              />
              
              <Footer />
            </>
          }
          />
        <Route path="/laws" element={<Laws laws={laws} t={t} />} />
        <Route
          path="/news"
          element={
            <News
              news={news}
              t={t}
              onRefresh={fetchLatestCybercrimeNews}
              loading={loadingNews}
              error={newsError}
            />
          }
        />
        <Route path="/about" element={<About t={t} />} />
        <Route
          path="/admin-login"
          element={<AdminLogin onLogin={setIsLoggedIn} usernameStored={username} passwordStored={password} t={t} />}
        />
        <Route
          path="/admin"
          element={
            <Admin
              isLoggedIn={isLoggedIn}
              laws={laws}
              addLaw={addLaw}
              news={news}
              addNews={addNews}
              removeLaw={removeLaw}
              removeNews={removeNews}
              username={username}
              password={password}
              updateCredentials={updateCredentials}
              t={t}
              cybercrimeContent={cybercrimeContent}
              setCybercrimeContent={setCybercrimeContent}
              policies={policies}
              addPolicy={addPolicy}
              removePolicy={removePolicy}
        
            />
          }
        />
        <Route path="/cyber-law-policies" element={<Policies policies={policies} />} />

      </Routes>
      <Chatbot t={t} language={languageState} />

     
    </Router>
  );
}

export default App;


