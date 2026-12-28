import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from './Icon';
import '../../styles/search.css';

export default function SearchBox({ className = '' }) {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const go = (e) => {
    e.preventDefault();
    nav(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search');
  };
  return (
    <form className={`sr-box sr-mini ${className}`} onSubmit={go} role="search">
      <Icon name="search" size={16} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search topics: React, SQL, grammar" aria-label="Search Coodley" />
      <button type="submit" className="btn-primary">Search</button>
    </form>
  );
}
