import { useRef, useState } from 'react';
import logo from '../../assets/images/logo.png';
import Button from '../../components/ui/Button.jsx';
import Dialog from '../../components/ui/Dialog.jsx';
import { siteConfig } from '../../config/siteConfig.js';
import { createEnquiryText, enquiryTypes, validateEnquiry } from '../../lib/enquiry.js';
import './Contact.css';

const contactFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Business email', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'organisation', label: 'Company name', autoComplete: 'organization' },
];

export default function ContactDialog({ open, onClose, type, onTypeChange }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [manualText, setManualText] = useState('');
  const [copying, setCopying] = useState(false);
  const form = useRef(null);
  const revision = useRef(0);
  const enquiry = enquiryTypes[type];
  const fields = [...contactFields, { name: 'location', label: enquiry.locationLabel }];
  if (enquiry.detail) fields.push({ ...enquiry.detail, inputMode: 'numeric', maxLength: 12 });

  const title =
    type === 'mine'
      ? 'Tell us about your site.'
      : type === 'trucking'
        ? 'Tell us about your fleet.'
        : enquiry.title;
  const typeOptions = Object.entries(enquiryTypes).filter(
    ([key]) => type === 'general' || key !== 'general',
  );

  const clearFeedback = () => {
    revision.current += 1;
    setStatus('');
    setManualText('');
  };

  const update = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    clearFeedback();
  };

  const changeType = (event) => {
    onTypeChange(event.target.value);
    setErrors({});
    clearFeedback();
  };

  const close = () => {
    setErrors({});
    clearFeedback();
    onClose();
  };

  const submit = async (event) => {
    event.preventDefault();
    if (copying) return;
    const draft = { name: '', email: '', message: '', ...values, type };
    const nextErrors = validateEnquiry(draft);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.current.elements.namedItem(firstError)?.focus();
      return;
    }

    const text = createEnquiryText(draft);
    if (siteConfig.contact.email) {
      window.location.href = `mailto:${encodeURIComponent(siteConfig.contact.email)}?subject=${encodeURIComponent('Partnership enquiry — Zimele Energy Group')}&body=${encodeURIComponent(text)}`;
      setStatus('Your email app will open a draft. Review it and send it from there.');
      return;
    }

    const submittedRevision = revision.current;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(text);
      if (revision.current === submittedRevision) {
        setStatus('Enquiry copied. Share it with your Zimele contact.');
      }
    } catch {
      if (revision.current === submittedRevision) {
        setManualText(text);
        setStatus('Your enquiry is ready. Select and copy the text below.');
      }
    } finally {
      setCopying(false);
    }
  };

  const fieldProps = (name) => ({
    id: `enquiry-${name}`,
    name,
    value: values[name] ?? '',
    onChange: update,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `error-${name}` : undefined,
  });

  const fieldError = (name) =>
    errors[name] && (
      <span id={`error-${name}`} className="field-error">
        {errors[name]}
      </span>
    );

  return (
    <Dialog
      open={open}
      onClose={close}
      title={title}
      className="enquiry-dialog"
      eyebrow="Partnership enquiry"
      visual={<img src={logo} alt="" width="168" height="55" />}
    >
      <p>{enquiry.description}</p>
      <form ref={form} className="enquiry-form" noValidate onSubmit={submit}>
        <fieldset className="enquiry-types">
          <legend className="sr-only">Enquiry type</legend>
          <div className="enquiry-types__options">
            {typeOptions.map(([value, { label }]) => (
              <label key={value} className={type === value ? 'is-selected' : undefined}>
                <input
                  type="radio"
                  name="enquiry-type"
                  value={value}
                  checked={type === value}
                  onChange={changeType}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="enquiry-fields">
          {fields.map((field) => (
            <div
              className={`form-field ${field.inputMode ? 'form-field--wide' : ''}`}
              key={field.name}
            >
              <label htmlFor={`enquiry-${field.name}`}>
                {field.label}
                {field.inputMode && <span className="field-optional"> (optional)</span>}
              </label>
              <input
                {...fieldProps(field.name)}
                type={field.type ?? 'text'}
                autoComplete={field.autoComplete}
                inputMode={field.inputMode}
                maxLength={field.maxLength ?? 120}
                placeholder={
                  field.name === 'name'
                    ? 'Your name'
                    : field.name === 'email'
                      ? 'you@company.co.za'
                      : field.name === 'organisation'
                        ? 'Your company'
                        : field.name === 'location'
                          ? 'Town or province'
                          : field.name === 'monthlyVolume'
                            ? 'e.g. 50,000 litres'
                            : 'e.g. 8 trucks'
                }
                required={!field.inputMode}
              />
              {fieldError(field.name)}
            </div>
          ))}
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-message">What would you like to discuss?</label>
          <textarea
            {...fieldProps('message')}
            rows="3"
            maxLength="3000"
            required
            placeholder={
              type === 'mine'
                ? 'Tell us about your supply or storage needs'
                : type === 'trucking'
                  ? 'Tell us about the route or mine you serve'
                  : 'Tell us how we can help'
            }
          />
          {fieldError('message')}
        </div>
        <div className="enquiry-footer">
          <Button type="submit" className="enquiry-submit" disabled={copying}>
            {siteConfig.contact.email ? 'Create email enquiry' : 'Copy enquiry'}
          </Button>
          <p className="enquiry-help">
            Your enquiry opens as an email draft or copies for you to share.
          </p>
        </div>
        <p className="form-status" role="status">
          {status}
        </p>
        {manualText && (
          <div className="form-field">
            <label htmlFor="prepared-enquiry">Your prepared enquiry</label>
            <textarea
              id="prepared-enquiry"
              rows="7"
              readOnly
              value={manualText}
              onFocus={(event) => event.target.select()}
            />
          </div>
        )}
      </form>
    </Dialog>
  );
}
