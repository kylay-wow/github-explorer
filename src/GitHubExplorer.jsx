import { useState } from 'react'
import './GitHubExplorer.css'

function GitHubExplorer() {

    const [username, setUsername] = useState('')
    const [repos, setRepos] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [language,setLanguage] = useState('ALL')

    function fetchRepos(){
        if (username.length === 0){
            return
        }
        setLoading(true)
        setError(null)
        setRepos([])
        setLanguage('ALL')

        fetch(`https://api.github.com/users/${username}/repos?per_page=10&sort=updated`)
        .then(response => {
            if (!response.ok) {
                throw new Error(
                    response.status === 404
                        ? 'GitHub username not found!'
                        : 'Something went wrong.'
                )
            }
            return response.json()
        })
        .then(data => {
            setRepos(data)
            setLoading(false)
        })
        .catch(err => {
            setError(err.message)
            setLoading(false)
        })
    }
        
    const filteredRepos = language === 'ALL'
        ? repos
        : repos.filter(repo => repo.language === language)

    const languages = [
        'ALL',
        ...new Set(repos.map(repo => repo.language).filter(Boolean))
    ]
    
    return (
        <div className="github-explorer">
            <div className="explorer-container">
                <h1>GitHub Repository Explorer</h1>
                <div className="search-section">
                    <input
                        type="text"
                        placeholder="Enter GitHub username..."
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <button onClick={fetchRepos}>
                        Search
                    </button>
                </div>
                {loading && ( 
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Loading repos...</p>
                    </div>
                    )}
                {error && <p className="error-message">{error}</p>}

                <div className="filter-section">
                    <label>Filter By language</label>
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                    >
                        {languages.map(lang => (
                            <option key={lang} value={lang}>
                                {lang === 'ALL' ? 'All Languages' : lang}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="repo-grid">
                    {filteredRepos.map(repo => (
                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            key={repo.id}
                            className="repo-card"
                        >
                            <h3>{repo.name}</h3>
                            <p>{repo.description || 'No description available.'}</p>
                            <p className="repo-stars">
                                {repo.stargazers_count} stars
                            </p>
                            <p className="repo-language">
                                {repo.language || 'Not specified'}
                            </p>
                            <p className="repo-updated">
                                Last updated: {new Date(repo.updated_at).toLocaleDateString()}
                            </p>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default GitHubExplorer