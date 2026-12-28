import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import SEO from '../../components/seo/SEO';
import Section from '../../components/ui/Section';
import { useAuth } from '../../context/AuthContext';
import Breadcrumbs from '../../components/ui/Breadcrumbs';

export default function CommunityProjects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db) return;
    getDocs(query(collection(db, 'projects'), where('status', '==', 'approved'), orderBy('createdAt', 'desc')))
      .then((snap) => setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SEO title="Project Showcase" description="Projects built by Coodley students." path="/community/projects/" />
      <div className="page-pad">
        <Breadcrumbs items={[{ label: 'Community', href: '/community/' }, { label: 'Project Showcase', href: '/community/projects/' }]} />
        <Section eyebrow="Showcase" title="Project Showcase">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Link to={user ? '/community/submit/' : '/login'} className="btn-primary">
              + Submit your project
            </Link>
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--text3)' }}>Loading…</p>
          ) : projects.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text2)' }}>No approved projects yet — submit the first one!</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
              {projects.map((p) => (
                <a
                  key={p.id}
                  href={p.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--surface)', textDecoration: 'none', color: 'inherit' }}
                >
                  {p.imageUrl && <img src={p.imageUrl} alt={p.title} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />}
                  <div style={{ padding: '16px' }}>
                    <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '6px' }}>{p.title}</h3>
                    <p style={{ color: 'var(--text2)', fontSize: '.84rem' }}>{p.description}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </Section>
      </div>
    </>
  );
}
