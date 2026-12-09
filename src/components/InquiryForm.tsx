import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { makeInquirySchema, type InquiryData, type InquiryInput } from '../schemas/inquiry';
import { WIX_FORM_FIELDS } from '../wix/config';
import { loadFormSchema, submitInquiry, type WixFormSchema } from '../wix/forms';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const F = WIX_FORM_FIELDS;

/** Everything here — labels, placeholders, choices, limits — comes from the Wix form. */
export function InquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');
  const [schema, setSchema] = useState<WixFormSchema | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadFormSchema()
      .then((s) => !cancelled && setSchema(s))
      .catch(() => {
        /* the form still renders with its built-in labels */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const field = (target: string) => schema?.fields[target];
  const eventTypeOptions = useMemo(
    () => field(F.eventType)?.options?.map((o) => o.value) ?? [],
    [schema],
  );
  const detailsMax = field(F.details)?.maxLength ?? 500;
  const detailsMin = field(F.details)?.minLength ?? 10;

  const resolverSchema = useMemo(
    () => makeInquirySchema({ eventTypes: eventTypeOptions, detailsMax, detailsMin }),
    [eventTypeOptions, detailsMax, detailsMin],
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput, unknown, InquiryData>({
    resolver: zodResolver(resolverSchema),
    mode: 'onTouched',
    defaultValues: { website: '' },
  });

  const detailsLength = (watch('details') ?? '').length;

  const onSubmit = async (data: InquiryData) => {
    setStatus('submitting');
    setErrorText('');
    try {
      await submitInquiry({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        eventDate: data.eventDate,
        guestCount: data.guestCount,
        eventType: data.eventType,
        eventLocation: data.eventLocation,
        details: data.details,
      });
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
      setErrorText('Something went wrong sending your request. Please try again.');
    }
  };

  const busy = isSubmitting || status === 'submitting';
  const label = (target: string, fallback: string) => field(target)?.label ?? fallback;
  const required = (target: string, fallback: boolean) => field(target)?.required ?? fallback;
  const placeholder = (target: string, fallback?: string) => field(target)?.placeholder ?? fallback;

  return (
    <form className="form" noValidate onSubmit={handleSubmit(onSubmit)} aria-describedby="form-status">
      <div className="hp-field" aria-hidden="true">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register('website')} />
        </label>
      </div>

      <div className="form__row">
        <Field id="fullName" label={label(F.fullName, 'Full Name')} required={required(F.fullName, true)} error={errors.fullName?.message}>
          <input
            id="fullName"
            autoComplete="name"
            placeholder={placeholder(F.fullName)}
            aria-invalid={!!errors.fullName}
            {...register('fullName')}
          />
        </Field>
        <Field id="email" label={label(F.email, 'Email Address')} required={required(F.email, true)} error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={placeholder(F.email)}
            aria-invalid={!!errors.email}
            {...register('email')}
          />
        </Field>
      </div>

      <div className="form__row">
        <Field id="phone" label={label(F.phone, 'Phone Number')} required={required(F.phone, false)} error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={placeholder(F.phone, 'Your phone number')}
            aria-invalid={!!errors.phone}
            {...register('phone')}
          />
        </Field>
        <Field id="eventDate" label={label(F.eventDate, 'Event Date')} required={required(F.eventDate, true)} error={errors.eventDate?.message}>
          <input id="eventDate" type="date" aria-invalid={!!errors.eventDate} {...register('eventDate')} />
        </Field>
      </div>

      <div className="form__row">
        <Field id="guestCount" label={label(F.guestCount, 'Guest Count')} required={required(F.guestCount, true)} error={errors.guestCount?.message}>
          <input
            id="guestCount"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder={placeholder(F.guestCount, 'e.g., 50')}
            aria-invalid={!!errors.guestCount}
            {...register('guestCount')}
          />
        </Field>
        <Field id="eventType" label={label(F.eventType, 'Event Type')} required={required(F.eventType, true)} error={errors.eventType?.message}>
          <select id="eventType" aria-invalid={!!errors.eventType} defaultValue="" {...register('eventType')}>
            <option value="" disabled>
              Select event type
            </option>
            {eventTypeOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="eventLocation"
        label={label(F.eventLocation, 'Event Location')}
        required={required(F.eventLocation, false)}
        error={errors.eventLocation?.message}
      >
        <input
          id="eventLocation"
          placeholder={placeholder(F.eventLocation, 'City or venue')}
          aria-invalid={!!errors.eventLocation}
          {...register('eventLocation')}
        />
      </Field>

      <Field id="details" label={label(F.details, 'Event Details')} required={required(F.details, true)} error={errors.details?.message}>
        <textarea
          id="details"
          rows={4}
          maxLength={detailsMax}
          placeholder={placeholder(F.details, 'Tell us more about your event (location, setup, service needs, special requests, etc.)')}
          aria-invalid={!!errors.details}
          aria-describedby="details-count"
          {...register('details')}
        />
        <span className="field__count" id="details-count">
          {detailsLength} / {detailsMax}
        </span>
      </Field>

      <div id="form-status" aria-live="polite">
        {status === 'error' && (
          <p className="form-status form-status--error" role="alert">
            {errorText}
          </p>
        )}
        {status === 'success' && (
          <p className="form-status form-status--ok" role="status">
            Thank you. Your inquiry has been received and we will be in touch.
          </p>
        )}
      </div>

      <button className="btn form__submit" type="submit" disabled={busy}>
        {busy ? 'Sending…' : (schema?.submitText ?? 'Request a Quote')} {!busy && <ArrowRight size={16} aria-hidden="true" />}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="field__req" aria-hidden="true">
            {' '}
            *
          </span>
        )}
        {required && <span className="hp-field"> (required)</span>}
      </label>
      {children}
      {error && (
        <span className="field__error" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}
