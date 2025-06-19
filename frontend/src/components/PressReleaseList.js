import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PressReleaseList = ({ t, isAdmin, onRefresh }) => {
    const [pressReleases, setPressReleases] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchPressReleases = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get('/api/press-releases');
            setPressReleases(response.data);
        } catch (err) {
            setError(t.fetchError);
            console.error('Error fetching press releases:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchExternalPressReleases = async () => {
        setLoading(true);
        setError(null);
        try {
            await axios.get('/api/press-releases/fetch-external');
            await fetchPressReleases(); // Refresh the list after fetching
            if (onRefresh) onRefresh();
        } catch (err) {
            setError(t.fetchError);
            console.error('Error fetching external press releases:', err);
        } finally {
            setLoading(false);
        }
    };

    const deletePressRelease = async (id) => {
        try {
            await axios.delete(`/api/press-releases/${id}`);
            setPressReleases(pressReleases.filter(release => release._id !== id));
        } catch (err) {
            console.error('Error deleting press release:', err);
        }
    };

    useEffect(() => {
        fetchPressReleases();
    }, []);

    return (
        <div className="press-releases-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h2 className="section-title">Press Releases</h2>
                {isAdmin && (
                    <button 
                        className="btn outline"
                        onClick={fetchExternalPressReleases}
                        disabled={loading}
                    >
                        <span className="material-icons">sync</span> Fetch Latest
                    </button>
                )}
            </div>
            
            {loading && <p>{t.loading}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <div className="cards-grid">
                {pressReleases.map((release) => (
                    <div className="news-card" key={release._id}>
                        <div className="news-content">
                            <div className="news-source">Nepal Police Cyber Bureau</div>
                            <h4>
                                <a 
                                    href={release.source_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    style={{ color: 'inherit', textDecoration: 'none' }}
                                >
                                    {release.title}
                                </a>
                            </h4>
                            <p>{release.content}</p>
                            <div className="news-date">
                                <span className="material-icons">schedule</span>
                                {new Date(release.date).toLocaleString()}
                            </div>
                            <a 
                              href={release.source_url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="btn outline"
                              style={{ marginTop: 8, display: 'inline-block' }}
                            >
                              View Press Release
                            </a>
                            {isAdmin && (
                                <button 
                                    onClick={() => {
                                        if (window.confirm('Are you sure you want to delete this press release?')) {
                                            deletePressRelease(release._id);
                                        }
                                    }}
                                    className="btn outline delete-btn"
                                    style={{ marginTop: 8 }}
                                >
                                    <span className="material-icons">delete</span> {t.delete}
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PressReleaseList;
