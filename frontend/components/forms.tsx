'use client';
import { prepareDraft } from '@/lib/email-draft';
import { bookingError, localMinute } from '@/lib/booking-time';
import { businessEmail } from '@/lib/content';
import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export type Option = { value: string; label: string };
const options = (items: Option[]) =>
  items.map((item) => (
    <option key={item.value} value={item.value}>
      {item.label}
    </option>
  ));
export function PublicForm({
  action,
  selectedService,
  services = [],
  jobSlug = 'general',
  timeZone = 'Asia/Kolkata',
  brief = '',
}: {
  action: 'enquiry' | 'booking' | 'application';
  selectedService?: string;
  services?: Option[];
  jobSlug?: string;
  timeZone?: string;
  brief?: string;
}) {
  const [draft, setDraft] = useState<ReturnType<typeof prepareDraft>>();
  const booking = action === 'booking';
  const application = action === 'application';
  const [zone, setZone] = useState(timeZone);
  useEffect(
    () => setZone(Intl.DateTimeFormat().resolvedOptions().timeZone || timeZone),
    [timeZone],
  );
  const [minimum, setMinimum] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    if (!booking) return;
    try {
      setMinimum(localMinute(zone, Date.now() + 60000));
    } catch {
      setMinimum('');
    }
  }, [booking, zone]);
  const email = businessEmail();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('website')) return;
    if (booking) {
      const issue = bookingError(String(data.get('preferred')), zone);
      if (issue) {
        setError(issue);
        return;
      }
    }
    const service =
      services.find((s) => s.value === data.get('service'))?.label || 'Help me decide';
    const subject = booking
      ? 'Consultation request'
      : application
        ? 'Career enquiry - ' + jobSlug
        : 'Project enquiry - ' + service;
    const fields = [
      ['Name', 'name'],
      ['Email', 'email'],
      ['Company', 'company'],
      ['Phone', 'phone'],
      ['Budget', 'budget'],
      ['Timeline', 'timeline'],
      ['Preferred time', 'preferred'],
      ['Time zone', 'zone'],
      ['Purpose', 'purpose'],
      ['Experience', 'message'],
      ['Project', 'description'],
    ];
    const body = fields
      .filter(([, key]) => data.get(key))
      .map(([label, key]) => label + ': ' + data.get(key))
      .join('\n');
    setDraft(prepareDraft(email, subject, body));
  }
  return (
    <form
      className="site-form"
      onSubmit={submit}
      onChange={() => {
        setDraft(undefined);
        setError('');
      }}
    >
      {booking && (
        <>
          <p>Suggest a time for your call. We will confirm availability by email.</p>
          <label>
            Preferred date and time
            <input type="datetime-local" name="preferred" min={minimum} required />
          </label>
          <label>
            Time zone
            <input
              placeholder="Asia/Kolkata"
              name="zone"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              required
            />
          </label>
        </>
      )}
      <div className="form-grid">
        <label>
          Full name
          <input name="name" autoComplete="name" required minLength={2} maxLength={180} />
        </label>
        <label>
          Email
          <input name="email" autoComplete="email" type="email" required maxLength={254} />
        </label>
        {action === 'enquiry' && (
          <>
            <label>
              Company
              <input name="company" autoComplete="organization" maxLength={180} />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" maxLength={180} />
            </label>
            <label>
              Service
              <select name="service" required key={selectedService} defaultValue={selectedService}>
                <option value="">Select a service</option>
                {options(services)}
                <option value="not-sure">Help me decide</option>
              </select>
            </label>
            <label>
              Estimated budget
              <input name="budget" maxLength={180} />
            </label>
            <label>
              Project timeline
              <input name="timeline" maxLength={180} />
            </label>
          </>
        )}
      </div>
      {application && <input type="hidden" name="jobSlug" value={jobSlug} />}
      <label>
        {booking
          ? 'Consultation purpose'
          : application
            ? 'Tell us about your experience'
            : 'Project description'}
        <textarea
          name={booking ? 'purpose' : application ? 'message' : 'description'}
          required
          minLength={booking || application ? 5 : 12}
          maxLength={10000}
          key={brief}
          defaultValue={brief}
        />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="check">
        <input name="consent" type="checkbox" required />
        <span>
          I agree that Investaplay Studios may use my details to respond to this request.{' '}
          <Link className="text-link" href="/play/privacy-policy/">
            Privacy policy
          </Link>
        </span>
      </label>
      <button className="button" type="submit">
        Prepare email <ArrowUpRight size={16} />
      </button>
      <small>
        Review and send your request to {email} in your email app.{' '}
        {application
          ? 'Attach your CV before sending.'
          : !booking
            ? 'You can attach a project brief there.'
            : ''}
      </small>
      {error && <p role="alert">{error}</p>}
      {draft && (
        <details open>
          <summary>Email draft</summary>
          <p>
            <span role="status">
              {draft.manual
                ? 'This draft is too long to open automatically. Copy it into an email to'
                : 'If your email app did not open, copy this message into an email to'}
            </span>{' '}
            <a className="text-link" href={'mailto:' + email}>
              {email}
            </a>
            .
          </p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{draft.text}</pre>
        </details>
      )}
    </form>
  );
}

export function ManageBooking({ timeZone }: { timeZone: string }) {
  return (
    <div className="site-form">
      <p>
        To reschedule or cancel, reply to your confirmation email or contact the studio with your
        appointment time and time zone ({timeZone}).
      </p>
      <a
        className="studio-action"
        href={'mailto:' + businessEmail() + '?subject=Consultation%20change'}
      >
        Contact the studio <ArrowUpRight />
      </a>
    </div>
  );
}
