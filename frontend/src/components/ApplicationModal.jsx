import { useEffect, useRef, useState } from "react";
import { submitApplication } from "../services/api";

const initialValues = { applicantName: "", email: "", phone: "", resumeUrl: "", reason: "" };

export default function ApplicationModal({ internship, onClose }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function update(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function validate() {
    const next = {};
    if (!values.applicantName.trim()) next.applicantName = "Full name is required.";
    if (!values.email.trim()) next.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!values.phone.trim()) next.phone = "Phone number is required.";
    try {
      const url = new URL(values.resumeUrl);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      next.resumeUrl = "Enter a safe HTTP or HTTPS resume URL.";
    }
    if (!values.reason.trim()) next.reason = "Tell us why you want this internship.";
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSubmitting(true);
    setSuccess("");
    try {
      await submitApplication({ ...values, internshipId: internship.id });
      setSuccess(`Application submitted successfully for ${internship.title}.`);
      setValues(initialValues);
    } catch (error) {
      const response = error.response?.data;
      setErrors(response?.errors || { form: response?.message || "Unable to submit your application. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="application-modal" role="dialog" aria-modal="true" aria-labelledby="application-title" ref={dialogRef}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">Apply to internship</p>
            <h2 id="application-title">{internship.title}</h2>
          </div>
          <button ref={closeRef} className="icon-button" type="button" aria-label="Close application form" onClick={onClose}>×</button>
        </div>
        {success && <div className="alert success" role="status">{success}</div>}
        <form onSubmit={handleSubmit} noValidate>
          {errors.form && <div className="alert error" role="alert">{errors.form}</div>}
          <Field label="Full Name" name="applicantName" value={values.applicantName} error={errors.applicantName} onChange={update} />
          <Field label="Email Address" name="email" type="email" value={values.email} error={errors.email} onChange={update} />
          <Field label="Phone Number" name="phone" type="tel" value={values.phone} error={errors.phone} onChange={update} />
          <Field label="Resume URL" name="resumeUrl" type="url" value={values.resumeUrl} error={errors.resumeUrl} onChange={update} placeholder="https://..." />
          <div className="field">
            <label htmlFor="reason">Why do you want this internship?</label>
            <textarea id="reason" name="reason" value={values.reason} onChange={update} aria-invalid={Boolean(errors.reason)} aria-describedby={errors.reason ? "reason-error" : undefined} />
            {errors.reason && <span className="field-error" id="reason-error">{errors.reason}</span>}
          </div>
          <button className="button primary submit-button" type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, error, onChange, value, type = "text", placeholder }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />
      {error && <span className="field-error" id={`${name}-error`}>{error}</span>}
    </div>
  );
}
