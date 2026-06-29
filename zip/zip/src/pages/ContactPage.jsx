import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import PageHero from '../components/UI/PageHero';
import { contactAPI } from '../utils/api';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

// ── Enquiry types ─────────────────────────────────────────────────────────────
const ENQUIRY_TYPES = [
  { value: '', label: '— Select enquiry type —' },
  { value: 'admission', label: 'Admission Enquiry' },
  { value: 'courses', label: 'Course Information' },
  { value: 'faculty', label: 'Faculty / Research' },
  { value: 'placement', label: 'Placement & Careers' },
  { value: 'labs', label: 'Lab & Infrastructure' },
  { value: 'certification', label: 'Certification Guidance' },
  { value: 'other', label: 'Other' },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'When do admissions open for 2026–27?',
    a: 'Admissions for 2026–27 are currently open on a rolling basis until seats are filled. We recommend applying early. Contact us via WhatsApp or email for the latest seat availability.',
  },
  {
    q: 'What is the eligibility for B.Sc Cyber Security?',
    a: 'Candidates must have completed 10+2 (HSC) from a recognized board with a minimum of 55% aggregate. Students from any stream — Science, Commerce, or Arts — are eligible.',
  },
  {
    q: 'Do you offer placement assistance?',
    a: 'Yes — we provide 100% placement support including mock interviews, aptitude training, soft skills development, and direct industry partnerships.',
  },
  {
    q: 'Can I visit the department labs?',
    a: 'Absolutely! We welcome prospective students and parents for lab visits. Contact us in advance to schedule a guided tour during working hours.',
  },
  {
    q: 'Which certifications can students pursue?',
    a: 'Our faculty guide students toward CEH, CompTIA Security+, CISSP, OSCP, and AWS Security Specialty certifications with study resources and exam guidance.',
  },
  {
    q: 'How quickly will I get a reply?',
    a: 'WhatsApp queries are answered within 2 hours on working days. Email responses within 24 hours. For urgent matters, call us directly during office hours.',
  },
];

// ── Shared styles ─────────────────────────────────────────────────────────────
const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: '10px',
  border: '1.5px solid var(--border-light)',
  fontSize: '0.93rem',
  fontFamily: 'var(--font-body)',
  color: 'var(--text)',
  background: 'white',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-body)',
  fontSize: '0.75rem',
  fontWeight: '600',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'var(--blue-dark)',
  marginBottom: '7px',
};

// ── FAQ item ──────────────────────────────────────────────────────────────────
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: 'white',
      border: '1px solid var(--border-light)',
      borderRadius: '12px',
      overflow: 'hidden',
      transition: 'box-shadow 0.2s',
      boxShadow: open ? '0 4px 20px var(--shadow)' : 'none',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px 20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '12px',
        }}
      >
        <span style={{ fontWeight: '600', fontSize: '0.95rem', color: 'var(--blue-dark)', flex: 1 }}>
          {q}
        </span>
        <span style={{
          width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
          background: open ? 'var(--blue-dark)' : 'var(--off-white)',
          border: '1px solid var(--border-light)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s',
          fontSize: '1.1rem',
          color: open ? 'white' : 'var(--blue-dark)',
        }}>
          {open ? '−' : '+'}
        </span>
      </button>
      {open && (
        <div style={{
          padding: '0 20px 18px',
          fontSize: '0.9rem',
          color: 'var(--text-mid)',
          lineHeight: '1.75',
          borderTop: '1px solid var(--border-light)',
          paddingTop: '14px',
        }}>
          {a}
        </div>
      )}
    </div>
  );
}

// ── Map Card ───────────────────────────────────────────────────────────────────
function MapCard() {
  return (
    <div style={{
      background: 'white',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      {/* Map header */}
      <div style={{
        background:'var(--off-white)', borderBottom:'1px solid var(--border-light)',
        padding:'14px 20px', display:'flex', alignItems:'center',
        justifyContent:'space-between', gap:'10px',
      }}>
        <span style={{ fontFamily:'var(--font-display)', fontSize:'0.95rem',
          fontWeight:'700', color:'var(--blue-dark)', letterSpacing:'0.04em' }}>
          Our Location
        </span>
      </div>

      {/* Map iframe */}
      <div style={{ height:'380px', background:'#e0e8f0', lineHeight:0 }}>
        <iframe
          title="Department Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.454609307513!2d77.69570830853135!3d11.301445188834652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96e52bc3f6c83%3A0x2ab8708d1c8b3a3!2sErode%20Arts%20and%20Science%20College!5e0!3m2!1sen!2sin!4v1748000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border:0, display:'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Open in Maps link */}
      <a
        href="https://www.google.com/maps/place/Erode+Arts+and+Science+College/@11.3014452,77.6982886,17z/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display:'flex', alignItems:'center', justifyContent:'center', gap:'8px',
          padding:'12px 20px',
          background:'var(--off-white)', borderTop:'1px solid var(--border-light)',
          fontFamily:'var(--font-display)', fontSize:'0.82rem', fontWeight:'600',
          letterSpacing:'0.04em', color:'var(--blue-dark)',
          textDecoration:'none', textTransform:'uppercase',
          transition:'background 0.2s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--border-light)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--off-white)'; }}
      >
        Open in Google Maps
      </a>
    </div>
  );
}

// ── Quick-action buttons ──────────────────────────────────────────────────────
function QuickActions() {
  const actions = [
    { href: 'https://wa.me/918667316956', label: 'WhatsApp Us', bg: '#1A6B3A' },
    { href: 'tel:+918667316956', label: 'Call Us', bg: 'var(--blue-dark)' },
    { href: 'mailto:cybersecurity@college.edu', label: 'Email Us', bg: 'var(--blue-secondary)' },
  ];

  return (
    <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
      {actions.map(({ href, label, bg }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          style={{
            flex:'1', minWidth:'120px', padding:'12px 16px',
            background: bg, borderRadius:'10px',
            color:'white', fontWeight:'700', fontSize:'0.82rem',
            display:'flex', alignItems:'center', justifyContent:'center', gap:'8px',
            textDecoration:'none', fontFamily:'var(--font-display)', letterSpacing:'0.05em',
            transition:'opacity 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.9';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {label}
        </a>
      ))}
    </div>
  );
}

// ── Form initial state ────────────────────────────────────────────────────────
const INIT = { firstName:'', lastName:'', email:'', phone:'', subject:'', message:'' };

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  useScrollRevealAll();

  useEffect(() => { document.title = 'Contact | Cyber Security Department'; }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.subject) errs.subject = 'Please select an enquiry type';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await contactAPI.submit(form);
      setSubmitted(true);
      toast.success("Message sent! We'll respond within 24 hours.");
    } catch (err) {
      toast.error(err.message || 'Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Field helper ─────────────────────────────────────────────────────────
  const field = (name, label, type = 'text', placeholder = '') => (
    <div>
      <label style={labelStyle} htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        style={{
          ...inputStyle,
          borderColor: errors[name] ? 'var(--error)' : form[name] ? 'var(--blue-dark)' : 'var(--border-light)',
          boxShadow: errors[name]
            ? '0 0 0 3px rgba(185,28,28,0.1)'
            : form[name] ? '0 0 0 3px rgba(1,31,101,0.08)' : 'none',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'var(--blue-dark)';
          e.target.style.boxShadow = '0 0 0 3px rgba(1,31,101,0.1)';
        }}
        onBlur={(e) => {
          if (errors[name]) {
            e.target.style.borderColor = 'var(--error)';
            e.target.style.boxShadow = '0 0 0 3px rgba(185,28,28,0.1)';
          } else if (form[name]) {
            e.target.style.borderColor = 'var(--blue-dark)';
            e.target.style.boxShadow = '0 0 0 3px rgba(1,31,101,0.08)';
          } else {
            e.target.style.borderColor = 'var(--border-light)';
            e.target.style.boxShadow = 'none';
          }
        }}
      />
      {errors[name] && (
        <p style={{ color:'var(--error)', fontSize:'0.78rem', marginTop:'5px', marginBottom:0 }}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" />

      {/* ── Contact info bar ── */}
      <section style={{
        background:'var(--off-white)',
        borderBottom:'1px solid var(--border-light)',
        padding:'32px 0',
      }}>
        <div className="container">
          <div className="contact-info-grid" style={{
            display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'24px',
          }}>
            {[
              { title:'Phone', val:'+91 8667316956', href:'tel:+918667316956' },
              { title:'Email', val:'cybersecurity@college.edu', href:'mailto:cybersecurity@college.edu' },
              { title:'Address', val:'Erode Arts and Science College, Erode - 638009', href:'#map' },
            ].map(({ title, val, href }) => (
              <div key={title} style={{ display:'flex', alignItems:'flex-start', gap:'14px' }} className="reveal">
                <div style={{
                  width:'4px', height:'44px', borderRadius:'2px', flexShrink:0,
                  background:'linear-gradient(180deg, var(--blue-primary), var(--blue-secondary))',
                }} />
                <div>
                  <div style={{
                    fontFamily:'var(--font-display)', fontSize:'0.7rem',
                    textTransform:'uppercase', letterSpacing:'0.07em',
                    color:'var(--text-mid)', marginBottom:'4px',
                  }}>{title}</div>
                  {href ? (
                    <a href={href} style={{
                      fontWeight:'600', color:'var(--blue-dark)',
                      fontSize:'0.88rem', lineHeight:'1.4', textDecoration:'none',
                    }}
                    onMouseEnter={(e) => { e.target.style.color = 'var(--blue-primary)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--blue-dark)'; }}
                    >{val}</a>
                  ) : (
                    <div style={{ fontWeight:'600', color:'var(--blue-dark)', fontSize:'0.88rem', lineHeight:'1.4' }}>{val}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main: form + sidebar ── */}
      <section className="section-pad">
        <div className="container">
          <div className="contact-main-grid" style={{
            display:'grid', gridTemplateColumns:'1fr 380px', gap:'48px', alignItems:'start',
          }}>

            {/* ── Contact form ── */}
            <div className="reveal">
              <h2 style={{ marginBottom:'8px' }}>Send a Message</h2>
              <p style={{ color:'var(--text-mid)', marginBottom:'32px' }}>
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              {submitted ? (
                <div style={{
                  background:'linear-gradient(135deg, #EAF3EC, #F1F8F3)',
                  border:'1.5px solid rgba(26,107,58,0.3)',
                  borderRadius:'var(--radius-lg)',
                  padding:'48px 32px',
                  textAlign:'center',
                }}>
                  <div style={{
                    width:'48px', height:'4px', borderRadius:'2px',
                    background:'#1A6B3A',
                    margin:'0 auto 20px',
                  }} />
                  <h3 style={{ color:'#1A6B3A', marginBottom:'8px' }}>Message Received!</h3>
                  <p style={{ color:'var(--text-mid)', margin:'0 0 24px' }}>
                    Thank you for reaching out. We will respond within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm(INIT); setErrors({}); }}
                    className="btn btn-primary"
                    style={{ margin:'0 auto' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px', marginBottom:'20px' }}>
                    {field('firstName', 'First Name', 'text', 'First name')}
                    {field('lastName', 'Last Name', 'text', 'Last name')}
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px', marginBottom:'20px' }}>
                    {field('email', 'Email Address', 'email', 'your@email.com')}
                    {field('phone', 'Phone (Optional)', 'tel', '+91 XXXXX XXXXX')}
                  </div>

                  {/* Enquiry type */}
                  <div style={{ marginBottom:'20px' }}>
                    <label style={labelStyle} htmlFor="subject">Enquiry Type</label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        borderColor: errors.subject ? 'var(--error)' : form.subject ? 'var(--blue-dark)' : 'var(--border-light)',
                        cursor:'pointer',
                      }}
                    >
                      {ENQUIRY_TYPES.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p style={{ color:'var(--error)', fontSize:'0.78rem', marginTop:'5px', marginBottom:0 }}>
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom:'28px' }}>
                    <label style={labelStyle} htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you…"
                      style={{
                        ...inputStyle,
                        resize:'vertical',
                        minHeight:'130px',
                        borderColor: errors.message ? 'var(--error)' : form.message ? 'var(--blue-dark)' : 'var(--border-light)',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = 'var(--blue-dark)';
                        e.target.style.boxShadow = '0 0 0 3px rgba(1,31,101,0.1)';
                      }}
                      onBlur={(e) => {
                        if (errors.message) {
                          e.target.style.borderColor = 'var(--error)';
                          e.target.style.boxShadow = '';
                        } else if (form.message) {
                          e.target.style.borderColor = 'var(--blue-dark)';
                          e.target.style.boxShadow = '0 0 0 3px rgba(1,31,101,0.08)';
                        } else {
                          e.target.style.borderColor = 'var(--border-light)';
                          e.target.style.boxShadow = 'none';
                        }
                      }}
                    />
                    <div style={{ display:'flex', justifyContent:'space-between', marginTop:'4px' }}>
                      {errors.message
                        ? <p style={{ color:'var(--error)', fontSize:'0.78rem', margin:0 }}>{errors.message}</p>
                        : <span />}
                      <span style={{ fontSize:'0.75rem', color:'var(--text-mid)' }}>
                        {form.message.length}/2000
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ width:'100%', justifyContent:'center', opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? (
                      <>
                        <div style={{
                          width:'18px', height:'18px',
                          border:'2px solid rgba(255,255,255,0.3)',
                          borderTopColor:'white', borderRadius:'50%',
                          animation:'spin 0.8s linear infinite',
                        }} />
                        Sending…
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* ── Right sidebar ── */}
            <div style={{ display:'flex', flexDirection:'column', gap:'24px' }}>
              {/* Map card */}
              <div id="map" className="reveal">
                <MapCard />
              </div>

              {/* Quick action buttons */}
              <div className="reveal">
                <QuickActions />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="section-pad" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to the most common questions we receive from prospective students and parents.</p>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px', maxWidth:'800px', margin:'0 auto' }}>
            {FAQS.map((faq) => (
              <div key={faq.q} className="reveal">
                <FAQItem q={faq.q} a={faq.a} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .contact-main-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 900px) {
          .contact-info-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .contact-info-grid { grid-template-columns: 1fr !important; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
