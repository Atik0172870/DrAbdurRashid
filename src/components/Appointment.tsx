import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { data, telLink, whatsappLink } from '../data';
import type { IconName } from '../data/types';
import { openExternal } from '../util';
import Icon from './Icon';

const BD_MOBILE = /^(?:\+?88)?01[3-9]\d{8}$/;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const pretty = (s: string) => new Date(`${s}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

type DateMode = 'today' | 'tomorrow' | 'custom';
type Errors = Partial<Record<'name' | 'phone' | 'age' | 'date', string>>;

function Field({ id, label, icon, error, children, floating = true }: {
  id: string; label: string; icon: IconName; error?: string; children: ReactNode; floating?: boolean;
}) {
  return (
    <div className={`field ${floating ? '' : 'field--static'} ${error ? 'field--error' : ''}`}>
      <span className="field__icon"><Icon name={icon} size={20} /></span>
      {children}
      <label htmlFor={id}>{label}</label>
      {error && <small className="field__error" id={`${id}-err`}><Icon name="alert" size={14} /> {error}</small>}
    </div>
  );
}

/** Static site: the form builds a WhatsApp message and opens it — no server needed. */
export default function Appointment() {
  const { chambers, contact, services } = data;
  const [form, setForm] = useState({
    name: '', phone: '', age: '', gender: '', chamber: chambers[0]?.id ?? '',
    service: '', dateMode: 'today' as DateMode, date: '', problem: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const today = new Date();
  const tomorrow = new Date(Date.now() + 86400000);
  const chosenDate = form.dateMode === 'today' ? iso(today) : form.dateMode === 'tomorrow' ? iso(tomorrow) : form.date;

  const validate = (f = form): Errors => {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = 'Please enter the patient name';
    const phone = f.phone.replace(/[\s-]/g, '');
    if (!phone) e.phone = 'Please enter a mobile number';
    else if (!BD_MOBILE.test(phone)) e.phone = 'Enter a valid number, e.g. 01712345678';
    if (f.age && (Number(f.age) < 0 || Number(f.age) > 120)) e.age = 'Age must be 0–120';
    if (f.dateMode === 'custom' && !f.date) e.date = 'Please pick a date';
    return e;
  };

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (submitted) setErrors(validate(next));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const ch = chambers.find((c) => c.id === form.chamber);
    const msg = [
      'Assalamu Alaikum Doctor, I would like an appointment.',
      '',
      `Patient: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      form.age ? `Age: ${form.age}` : null,
      form.gender ? `Gender: ${form.gender}` : null,
      ch ? `Chamber: ${ch.name} (${ch.time})` : null,
      `Preferred date: ${pretty(chosenDate)}`,
      form.service ? `Service: ${form.service}` : null,
      form.problem.trim() ? `Problem: ${form.problem.trim()}` : null,
    ].filter((l): l is string => typeof l === 'string').join('\n');
    openExternal(whatsappLink(contact.whatsapp, msg));
    setToast('Opening WhatsApp… just press Send there.');
  };

  return (
    <section className="section section--tint" id="appointment">
      <div className="container appointment">
        <div className="appointment__info reveal">
          <p className="eyebrow">Appointment</p>
          <h2>Book a Serial</h2>
          <p>Fill in the form and tap <strong>Send via WhatsApp</strong>. Your request goes straight to the doctor's WhatsApp. You can also simply call.</p>
          <ul className="checklist">
            <li><Icon name="check" size={18} /> No registration needed</li>
            <li><Icon name="check" size={18} /> Quick reply on WhatsApp</li>
            <li><Icon name="check" size={18} /> Bring previous reports & prescriptions</li>
          </ul>
          <a className="appointment__call" href={telLink(contact.phone)}>
            <span className="appointment__call-icon"><Icon name="phone" size={22} /></span>
            <span><small>Call for serial</small><strong>{contact.phoneDisplay}</strong></span>
          </a>
        </div>

        <form className="card form reveal" onSubmit={submit} noValidate>
          <div className="form__head">
            <span className="form__head-icon"><Icon name="calendar" size={22} /></span>
            <div><h3>Appointment Request</h3><p>Fields marked * are required</p></div>
          </div>

          <fieldset className="form__group">
            <legend>Patient details</legend>
            <Field id="f-name" label="Patient name *" icon="user" error={errors.name}>
              <input id="f-name" placeholder=" " autoComplete="name" value={form.name}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'f-name-err' : undefined}
                onChange={(e) => update('name', e.target.value)} />
            </Field>
            <Field id="f-phone" label="Mobile number *" icon="phone" error={errors.phone}>
              <input id="f-phone" type="tel" inputMode="tel" placeholder=" " autoComplete="tel" value={form.phone}
                aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'f-phone-err' : undefined}
                onChange={(e) => update('phone', e.target.value)} />
            </Field>
            <div className="form__row">
              <Field id="f-age" label="Age" icon="calendar" error={errors.age}>
                <input id="f-age" type="number" inputMode="numeric" min={0} max={120} placeholder=" " value={form.age}
                  onChange={(e) => update('age', e.target.value)} />
              </Field>
              <div className="segmented" role="radiogroup" aria-label="Gender">
                {['Male', 'Female'].map((g) => (
                  <button type="button" key={g} role="radio" aria-checked={form.gender === g}
                    className={form.gender === g ? 'is-on' : ''} onClick={() => update('gender', form.gender === g ? '' : g)}>{g}</button>
                ))}
              </div>
            </div>
          </fieldset>

          <fieldset className="form__group">
            <legend>Choose chamber</legend>
            <div className="options">
              {chambers.map((c) => (
                <label key={c.id} className={`option ${form.chamber === c.id ? 'is-on' : ''}`}>
                  <input type="radio" name="chamber" value={c.id} checked={form.chamber === c.id} onChange={() => update('chamber', c.id)} />
                  <span className="option__radio" />
                  <span className="option__text"><strong>{c.name}</strong><small>{c.time}{c.isDemo ? ' · coming soon' : ''}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="form__group">
            <legend>Preferred date</legend>
            <div className="chips-select" role="radiogroup" aria-label="Preferred date">
              {([['today', 'Today'], ['tomorrow', 'Tomorrow'], ['custom', 'Pick a date']] as [DateMode, string][]).map(([m, l]) => (
                <button type="button" key={m} role="radio" aria-checked={form.dateMode === m}
                  className={form.dateMode === m ? 'is-on' : ''} onClick={() => update('dateMode', m)}>{l}</button>
              ))}
            </div>
            {form.dateMode === 'custom' && (
              <Field id="f-date" label="Date" icon="calendar" error={errors.date} floating={false}>
                <input id="f-date" type="date" min={iso(today)} value={form.date} onChange={(e) => update('date', e.target.value)} />
              </Field>
            )}
            {chosenDate && <p className="form__hint"><Icon name="check" size={14} /> {pretty(chosenDate)}</p>}
          </fieldset>

          <fieldset className="form__group">
            <legend>Reason for visit</legend>
            <Field id="f-service" label="Service needed" icon="grid" floating={false}>
              <select id="f-service" value={form.service} onChange={(e) => update('service', e.target.value)}>
                <option value="">Consultation / Not sure</option>
                {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
              </select>
            </Field>
            <Field id="f-problem" label="Describe the problem (optional)" icon="help">
              <textarea id="f-problem" rows={3} placeholder=" " value={form.problem} maxLength={500}
                onChange={(e) => update('problem', e.target.value)} />
            </Field>
          </fieldset>

          <button className="btn btn--whatsapp btn--block btn--lg" type="submit"><Icon name="send" size={18} /> Send via WhatsApp</button>
          <a className="btn btn--ghost btn--block" href={telLink(contact.phone)}><Icon name="phone" size={18} /> Or call {contact.phoneDisplay}</a>
        </form>
      </div>
      <div className={`toast ${toast ? 'is-show' : ''}`} role="status" aria-live="polite">
        <Icon name="check" size={18} /> {toast}
      </div>
    </section>
  );
}
