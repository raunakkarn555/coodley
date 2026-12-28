import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useEnrollment } from '../../lib/enrollment';
import CloudPrice from '../../components/billing/CloudPrice';
import Icon from '../../components/ui/Icon';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { COURSES } from '../../config/courses';
import { allCourseStatus } from '../../lib/trackerStats';
import { api } from '../../lib/api';
import { download } from '../../lib/cardCanvas';
import { certificateDetail, drawCertificate } from '../../lib/certificateCanvas';
import PublicLink from '../../components/courses/PublicLink';
import '../../styles/revise.css';

export default function Certificate() {
  const [params] = useSearchParams();
  const demo = params.get('demo') === '1';
  const [status, setStatus] = useState(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState(params.get('course') || '');
  const ref = useRef(null);
  const { user, isCloud, loading } = useAuth();
  const { enrolled } = useEnrollment();
  const [cert, setCert] = useState(undefined); // undefined = loading, null = not issued yet
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setStatus(allCourseStatus());
    try { setName(localStorage.getItem('coodley-cert-name') || ''); } catch { /* ignore */ }
  }, []);

  const sel = status && (status.find((s) => s.course.slug === slug) || status.find((s) => s.complete) || status[0]);
  const joined = !!sel && enrolled.includes(sel.course.slug);
  const earned = !!user && isCloud && joined && sel.complete;
  const sample = demo && !earned;
  const mine = cert && sel && cert.course === sel.course.slug ? cert : null;
  const show = !!sel && (sample || (earned && !!mine));
  const nm = (name.trim() || 'Your Name').slice(0, 40);
  const courseSlug = sel?.course.slug;

  useEffect(() => {
    setCert(undefined); setError('');
    if (!earned || !courseSlug) return undefined;
    let off = false;
    api.get(`/certificate?course=${courseSlug}`)
      .then((res) => { if (!off) setCert(res?.certificate || null); })
      .catch((err) => { if (!off) { setCert(null); setError(err.message); } });
    return () => { off = true; };
  }, [earned, courseSlug, user?.uid]);

  const issue = async () => {
    setBusy(true); setError('');
    try {
      const res = await api.post('/certificate', { course: courseSlug, name: name.trim(), done: sel.done, total: sel.total });
      setCert(res?.certificate || null);
    } catch (err) {
      setError(err.message || 'Could not generate the certificate.');
    }
    setBusy(false);
  };

  useEffect(() => {
    if (!show || !ref.current) return;
    const detail = certificateDetail(sel.course);
    drawCertificate(ref.current, mine
      ? { detail, ref: mine.id, name: mine.name, course: mine.courseTitle, done: mine.done, total: mine.total, date: Date.parse(mine.issuedAt), verifyUrl: `${window.location.origin}/verify/?id=${mine.id}` }
      // The sample shows where the ID and QR go, with a placeholder ID that can never verify.
      : { detail, ref: 'CD-XXXX-XXXX-XXXX (sample)', name: nm, course: sel.course.title, done: sel.total, total: sel.total, date: Date.now(), sample: true, verifyUrl: `${window.location.origin}/verify/?sample=1` });
  }, [show, nm, sel, mine]);

  const saveName = (v) => { setName(v); try { localStorage.setItem('coodley-cert-name', v); } catch { /* ignore */ } };

  return (
    <>
      <SEO title="Course certificate" description="Orbit plan members get a downloadable certificate after enrolling in a course and completing every topic." path="/certificate/" noindex />
      <div className="page-pad rv" style={{ maxWidth: 940 }}>
        <Breadcrumbs items={[{ label: 'Course completion', href: '/certificate/' }]} />
        <header className="rv-head">
          <h1>Course <span>certificate</span></h1>
          <p>For <b>Orbit plan members</b>: enroll in a course and tick <b>every topic</b> in the Progress Tracker. It records that you finished; it is not proof of skill or a job qualification.</p>
        </header>
        {status && sel && !show && !loading && (
          <div className="ct-box" role="status">
            <Icon name={isCloud ? 'pencil' : 'cloud'} size={28} />
            <h2>Certificate not generated</h2>
            <p>{sel.course.title}</p>
            <ul className="ct-checks">
              {[[isCloud && !!user, 'Active Orbit plan'], [joined, 'Enrolled in this course'], [sel.complete, `All topics completed (${sel.done} of ${sel.total}, ${sel.total - sel.done} left)`]].map(([ok, label]) => (
                <li key={label} className={ok ? 'ok' : ''}><Icon name={ok ? 'checkCircle' : 'x'} size={17} />{label}<span className="sr-only">{ok ? ': done' : ': pending'}</span></li>
              ))}
            </ul>
            {(!user || !isCloud) && <CloudPrice />}
            <div className="ct-actions">
              {!user && <Link to="/login" className="btn-primary">Log in</Link>}
              {user && !isCloud && <Link to="/dashboard/billing" className="btn-primary">Get Orbit plan</Link>}
              <Link to={`/courses/${sel.course.slug}/`} className="btn-ghost">{joined ? 'Continue course' : 'View course and enroll'}</Link>
              <a href={`/certificate/?demo=1&course=${sel.course.slug}`} className="btn-ghost">View sample</a>
            </div>
          </div>
        )}
        {earned && !sample && !mine && (
          <div className="ct-box">
            {cert === undefined ? <p role="status">Loading your certificate…</p> : (
              <>
                <h2>Generate your certificate</h2>
                <p>{sel.course.title}</p>
                <label className="cm-name">Name (as it should appear on the certificate)
                  <input value={name} maxLength={40} onChange={(e) => saveName(e.target.value)} placeholder="Enter your name" />
                </label>
                <p className="rv-fine">Check the spelling. The name cannot be changed after the certificate ID is issued. Anyone with the ID can see this name, the course and the date.</p>
                <div className="ct-actions"><button type="button" className="btn-primary" disabled={busy || name.trim().length < 2} onClick={issue}>{busy ? 'Generating…' : 'Generate certificate'}</button></div>
              </>
            )}
            {error && <p className="rv-fine" role="alert">{error}</p>}
          </div>
        )}
        {show && (
          <section style={{ marginTop: 20 }}>
            {sample && (
            <label className="cm-name">Name (as it should appear on the card)
              <input value={name} maxLength={40} onChange={(e) => saveName(e.target.value)} placeholder="Enter your name" />
            </label>
            )}
            {mine && (
              <>
                <p className="rv-fine">Certificate ID <b>{mine.id}</b>. <Link to={`/verify/?id=${mine.id}`}>Open the public page</Link></p>
              </>
            )}
            {sample && <p className="rv-fine">This is a <b>SAMPLE</b>. You have not completed this course yet. A real certificate gets its own unique ID, a QR code and a public link.</p>}
            <canvas ref={ref} className="cm-canvas" aria-label="Course completion card" />
            <div className="cs-actions" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
              <button type="button" className="btn-primary" onClick={() => download(ref.current, `coodley-${sel.course.slug}-completion${sample ? '-sample' : ''}.png`)}>Download PNG</button>
              <button type="button" className="btn-ghost" onClick={() => window.print()}>Print</button>
            </div>
            {mine && <PublicLink id={mine.id} note="Anyone with this link can see your name, the course and the date." />}
            {sample && <PublicLink path={`/certificate/?demo=1&course=${courseSlug}`} note="This link opens a SAMPLE only. Your verifiable link appears after your certificate is generated." />}
          </section>
        )}
        {status && (
          <div className="cm-list" style={{ marginTop: 28 }}>
            {status.map((s) => (
              <button key={s.course.slug} type="button" className={`cm-row${sel?.course.slug === s.course.slug ? ' on' : ''}`} onClick={() => setSlug(s.course.slug)}>
                <b>{s.course.title}</b>
                <span className="cm-bar"><i style={{ width: `${s.pct}%` }} /></span>
                <small>{s.done} / {s.total} topics · {s.pct}%{s.complete ? ' · complete' : ''}</small>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
