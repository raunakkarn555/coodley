import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import { api } from '../../lib/api';
import { CERT_ID } from '../../lib/certificateId';
import { certificateDetail, drawCertificate } from '../../lib/certificateCanvas';
import { COURSE_BY_SLUG } from '../../config/courses';
import PublicLink from '../../components/courses/PublicLink';
import '../../styles/revise.css';

export default function Verify() {
  const [params, setParams] = useSearchParams();
  const id = (params.get('id') || '').trim().toUpperCase();
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null); // { state: 'loading' | 'found' | 'missing' | 'error', certificate }

  useEffect(() => {
    setInput(id);
    if (!id) { setResult(null); return undefined; }
    if (!CERT_ID.test(id)) { setResult({ state: 'missing' }); return undefined; }
    let off = false;
    setResult({ state: 'loading' });
    api.get(`/certificate?id=${encodeURIComponent(id)}`)
      .then((res) => { const c = res?.certificate; if (!off) setResult(c ? { state: 'found', certificate: c } : { state: 'missing' }); })
      .catch(() => { if (!off) setResult({ state: 'error' }); });
    return () => { off = true; };
  }, [id]);

  const c = result?.certificate;
  // Set after mount: the prerendered HTML has no query string, so reading it during render breaks hydration.
  const [sample, setSample] = useState(false);
  useEffect(() => { setSample(!id && params.get('sample') === '1'); }, [id, params]);
  const canvas = useRef(null);
  useEffect(() => {
    const course = c && COURSE_BY_SLUG[c.course];
    if (!course || !canvas.current) return;
    drawCertificate(canvas.current, { detail: certificateDetail(course), ref: c.id, name: c.name, course: c.courseTitle, done: c.done, total: c.total, date: Date.parse(c.issuedAt), verifyUrl: `${window.location.origin}/verify/?id=${c.id}` });
  }, [c]);
  return (
    <>
      <SEO title="Verify a certificate" description="Check a Coodley course certificate by its unique ID." path="/verify/" noindex />
      <div className="page-pad rv" style={{ maxWidth: 720 }}>
        <Breadcrumbs items={[{ label: 'Verify certificate', href: '/verify/' }]} />
        <header className="rv-head">
          <h1>Verify a <span>certificate</span></h1>
          <p>Enter the certificate ID printed on a Coodley certificate, or scan its QR code.</p>
        </header>
        <form onSubmit={(e) => { e.preventDefault(); setParams({ id: input.trim().toUpperCase() }); }}>
          <label className="cm-name">Certificate ID
            <input value={input} maxLength={17} onChange={(e) => setInput(e.target.value)} placeholder="CD-XXXX-XXXX-XXXX" />
          </label>
          <button type="submit" className="btn-primary" style={{ marginTop: 10 }}>Verify</button>
        </form>
        <div role="status" style={{ marginTop: 20 }}>
          {sample && <div className="ct-box"><Icon name="pencil" size={28} /><h2>Sample QR code</h2><p>You scanned a sample certificate. It is not a real certificate and no one has earned it.</p></div>}
          {result?.state === 'loading' && <p>Checking…</p>}
          {result?.state === 'error' && <p>Could not check right now. Please try again.</p>}
          {result?.state === 'missing' && <div className="ct-box"><Icon name="x" size={28} /><h2>Not found</h2><p>No certificate has this ID. Check the characters and try again.</p></div>}
          {result?.state === 'found' && (
            <div className="ct-box">
              <Icon name="checkCircle" size={28} />
              <h2>Certificate found</h2>
              <p><b>{c.name}</b></p>
              <p>{c.courseTitle}</p>
              <p>{c.done} / {c.total} topics · Issued {new Date(c.issuedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p className="rv-fine">ID {c.id}. This confirms that Coodley issued this certificate. Topic completion is self-reported by the learner; it is not proof of skill or a qualification.</p>
            </div>
          )}
        </div>
        {c && (
          <section style={{ marginTop: 20 }}>
            {COURSE_BY_SLUG[c.course] && <canvas ref={canvas} className="cm-canvas" aria-label={`Certificate of ${c.name} for ${c.courseTitle}`} />}
            <PublicLink id={c.id} />
          </section>
        )}
      </div>
    </>
  );
}
