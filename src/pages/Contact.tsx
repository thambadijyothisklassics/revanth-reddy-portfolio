import { useState, type FormEvent } from 'react';

import {
  Globe,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

import { sendInquiry } from '../api';
import { useSite } from '../main';
import { SiteContentSections } from '../components/SiteContentSections';

import './contact.css';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  requirement_type: 'General Enquiry',
  message: '',
};

const enquiryCategories = [
  'General Enquiry',
  'Public Grievance Assistance',
  'Community Development',
  'Education & Student Support',
  'Healthcare & Medical Assistance',
  'Agriculture & Farmer Welfare',
  'Women & Youth Development',
  'Infrastructure & Local Development',
  'Environmental Initiatives',
  'Suggestions & Feedback',
  'Other',
];

export function Contact() {
  const { organization: o, page_content: p } = useSite();

  const [form, setForm] = useState(initialForm);

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setStatus(null);

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) {
      setStatus({
        type: 'error',
        message: 'Please complete all required fields.',
      });

      return;
    }

    setLoading(true);

    try {
      const response: any = await sendInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        requirement_type: form.requirement_type,
        message: form.message.trim(),
      });

      setStatus({
        type: 'success',
        message: `${
          response?.message || 'Your enquiry has been submitted successfully.'
        }${
          response?.inquiry_id
            ? ` Reference: ${response.inquiry_id}`
            : ''
        }`,
      });

      setForm({ ...initialForm });
    } catch (error: unknown) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Unable to submit your enquiry. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const location =
    [o.city, o.state].filter(Boolean).join(', ') ||
    'Telangana, India';

  return (
    <main className="pm-contact">

      <div className="pm-contact-container">

        {/* =================================
            CONTACT PAGE HEADING
        ================================= */}

        <header className="pm-contact-header">

          <div className="pm-contact-eyebrow">
            <MessageSquare size={15} />
            CONTACT &amp; PUBLIC ENGAGEMENT
          </div>

          <h1>Contact Us</h1>

          <div
            className="pm-contact-tricolor"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>

          <p>
            We welcome your enquiries, suggestions and
            feedback. Connect with us regarding public
            services, community development and welfare
            initiatives across Telangana.
          </p>

        </header>

        {/* =================================
            CONTACT INFORMATION CARDS
        ================================= */}

        <section
          className="pm-contact-info-grid"
          aria-label="Contact information"
        >

          {/* Website */}

          <article className="pm-contact-info-card">

            <div className="pm-contact-icon pm-icon-green">
              <Globe size={26} />
            </div>

            <div className="pm-contact-info-content">

              <h3>Website</h3>

              <p>Revanth Reddy Portfolio</p>

            </div>

          </article>

          {/* Location */}

          <article className="pm-contact-info-card">

            <div className="pm-contact-icon pm-icon-orange">
              <MapPin size={26} />
            </div>

            <div className="pm-contact-info-content">

              <h3>Location</h3>

              <p>{location}</p>

              {o.address && (
                <p>{o.address}</p>
              )}

            </div>

          </article>

          {/* Phone - Display when configured in admin */}

          {o.phone && (
            <article className="pm-contact-info-card">

              <div className="pm-contact-icon pm-icon-green">
                <Phone size={24} />
              </div>

              <div className="pm-contact-info-content">

                <h3>Phone</h3>

                <a href={`tel:${o.phone}`}>
                  {o.phone}
                </a>

                {o.alternate_phone && (
                  <a href={`tel:${o.alternate_phone}`}>
                    {o.alternate_phone}
                  </a>
                )}

              </div>

            </article>
          )}

          {/* Email - Display when configured in admin */}

          {o.email && (
            <article className="pm-contact-info-card">

              <div className="pm-contact-icon pm-icon-orange">
                <Mail size={24} />
              </div>

              <div className="pm-contact-info-content">

                <h3>Email Address</h3>

                <a href={`mailto:${o.email}`}>
                  {o.email}
                </a>

              </div>

            </article>
          )}

        </section>

        {/* =================================
            ENQUIRY FORM
        ================================= */}

        <section className="pm-contact-form-card">

          <div className="pm-form-header">

            <div className="pm-form-heading-icon">
              <MessageSquare size={23} />
            </div>

            <div>

              <h2>Send Your Enquiry</h2>

              <p>
                Please complete the form below to share
                your enquiry or feedback.
              </p>

            </div>

          </div>

          <form
            className="pm-contact-form"
            onSubmit={submit}
          >

            <div className="pm-form-grid">

              {/* Full Name */}

              <div className="pm-form-field">

                <label htmlFor="pm-name">
                  Your Name <span>*</span>
                </label>

                <input
                  id="pm-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    updateField('name', event.target.value)
                  }
                  required
                />

              </div>

              {/* Email Address */}

              <div className="pm-form-field">

                <label htmlFor="pm-email">
                  Email Address
                </label>

                <input
                  id="pm-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField('email', event.target.value)
                  }
                />

              </div>

              {/* Phone Number */}

              <div className="pm-form-field">

                <label htmlFor="pm-phone">
                  Phone Number <span>*</span>
                </label>

                <input
                  id="pm-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) =>
                    updateField('phone', event.target.value)
                  }
                  required
                />

              </div>

              {/* Enquiry Category */}

              <div className="pm-form-field">

                <label htmlFor="pm-category">
                  Enquiry Category <span>*</span>
                </label>

                <select
                  id="pm-category"
                  name="requirement_type"
                  value={form.requirement_type}
                  onChange={(event) =>
                    updateField(
                      'requirement_type',
                      event.target.value
                    )
                  }
                  required
                >

                  {enquiryCategories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}

                </select>

              </div>

              {/* Message */}

              <div className="pm-form-field pm-field-full">

                <label htmlFor="pm-message">
                  Your Message <span>*</span>
                </label>

                <textarea
                  id="pm-message"
                  name="message"
                  placeholder="Enter your enquiry, suggestions or feedback..."
                  rows={4}
                  value={form.message}
                  onChange={(event) =>
                    updateField('message', event.target.value)
                  }
                  required
                />

              </div>

            </div>

            {/* Privacy Information */}

            <p className="pm-form-note">
              Please do not include Aadhaar numbers,
              passwords, financial information or other
              sensitive personal details.
            </p>

            {/* Submit Button */}

            <button
              className="pm-submit-button"
              type="submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <Loader2
                    size={19}
                    className="pm-loading-icon"
                  />

                  Submitting Enquiry...
                </>
              ) : (
                <>
                  Submit Enquiry

                  <ArrowRight size={19} />
                </>
              )}

            </button>

            {/* API Response */}

            {status && (
              <div
                className={`pm-form-status pm-status-${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >

                {status.type === 'success' ? (
                  <CheckCircle2 size={21} />
                ) : (
                  <AlertCircle size={21} />
                )}

                <span>{status.message}</span>

              </div>
            )}

          </form>

        </section>

      </div>

      {/* Admin Configured Contact Sections */}

      <SiteContentSections
        sections={p.page_sections?.contact || []}
      />

    </main>
  );
}

export default Contact;