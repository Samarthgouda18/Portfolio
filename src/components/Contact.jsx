import { useRef, useState } from 'react';
import CONTACT_INFO from '../data/contact';
import './Contact.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  mobile: '',
  company: '',
  message: '',
};

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

function validateField(name, value) {
  const trimmedValue = value.trim();

  if (name === 'name' && !trimmedValue) {
    return 'Please enter your full name.';
  }

  if (name === 'email') {
    if (!trimmedValue) {
      return 'Please enter your email address.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
      return 'Please enter a valid email address.';
    }
  }

  if (name === 'message' && !trimmedValue) {
    return 'Please enter a message.';
  }

  return '';
}

function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const inputRefs = useRef({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      const error = validateField(name, value);
      if (error) {
        next[name] = error;
      } else {
        delete next[name];
      }
      return next;
    });
    setStatus({ type: 'idle', message: '' });
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = validateField(name, value);
    setErrors((current) => {
      const next = { ...current };
      if (error) {
        next[name] = error;
      } else {
        delete next[name];
      }
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};
    ['name', 'email', 'message'].forEach((name) => {
      const error = validateField(name, values[name]);
      if (error) {
        nextErrors[name] = error;
      }
    });
    setErrors(nextErrors);

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      inputRefs.current[firstInvalidField]?.focus();
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus({
        type: 'error',
        message: 'The contact form is not configured yet. Add VITE_FORM_ENDPOINT to .env.local.',
      });
      return;
    }

    setStatus({ type: 'sending', message: '' });
    let response;
    try {
      response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(event.currentTarget),
      });
    } catch (error) {
      console.error('Contact form request failed:', error);
      setStatus({
        type: 'error',
        message: 'Your message could not be sent. Check your connection and try again.',
      });
      return;
    }

    if (!response.ok) {
      setStatus({
        type: 'error',
        message: `Your message could not be sent (HTTP ${response.status}). Please try again.`,
      });
      return;
    }

    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus({ type: 'success', message: 'Thanks for your message. It has been sent.' });
  };

  const fieldProps = (name) => ({
    name,
    id: `contact-${name}`,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    ref: (element) => {
      inputRefs.current[name] = element;
    },
  });

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-heading">Contact</h2>

        <div className="contact-layout">
          <aside className="contact-info" aria-labelledby="contact-info-title">
            <h3 id="contact-info-title" className="contact-subtitle">
              Get in touch
            </h3>

            <dl className="contact-details-list">
              <div className="contact-detail">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                </dd>
              </div>
              {CONTACT_INFO.phone && (
                <div className="contact-detail">
                  <dt>Phone</dt>
                  <dd>{CONTACT_INFO.phone}</dd>
                </div>
              )}
            </dl>

            <h4 className="contact-connect-title">Connect</h4>
            <ul className="contact-connect-list">
              {CONTACT_INFO.links.map((link) => {
                const href =
                  link.href.startsWith('mailto:') || link.href.startsWith('http')
                    ? link.href
                    : `https://${link.href}`;
                const isExternal = href.startsWith('http');

                return (
                  <li key={link.label}>
                    <a
                      href={href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                    >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="contact-form-wrap">
            <h3 className="contact-subtitle">Send a message</h3>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-fields">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full name <span>(required)</span></label>
                  <input
                    {...fieldProps('name')}
                    type="text"
                    autoComplete="name"
                    required
                  />
                  {errors.name && <p className="field-error" id="contact-name-error">{errors.name}</p>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email <span>(required)</span></label>
                  <input
                    {...fieldProps('email')}
                    type="email"
                    autoComplete="email"
                    required
                  />
                  {errors.email && <p className="field-error" id="contact-email-error">{errors.email}</p>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-mobile">Mobile</label>
                  <input
                    {...fieldProps('mobile')}
                    type="tel"
                    autoComplete="tel"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-company">Business / Company <span>(optional)</span></label>
                  <input
                    {...fieldProps('company')}
                    type="text"
                    autoComplete="organization"
                  />
                </div>

                <div className="contact-field contact-field-message">
                  <label htmlFor="contact-message">Message <span>(required)</span></label>
                  <textarea
                    {...fieldProps('message')}
                    rows="4"
                    required
                  />
                  {errors.message && <p className="field-error" id="contact-message-error">{errors.message}</p>}
                </div>
              </div>

              <button className="contact-submit" type="submit" disabled={status.type === 'sending'}>
                {status.type === 'sending' ? 'Sending…' : 'Submit'}
              </button>

              {status.message && (
                <p
                  className={`contact-status contact-status-${status.type}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
