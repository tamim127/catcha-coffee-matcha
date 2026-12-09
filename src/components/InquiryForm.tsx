import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { eventTypes, inquirySchema, type InquiryData, type InquiryInput } from '../schemas/inquiry';
import { InquiryNotConfiguredError, submitInquiry } from '../services/inquiryService';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'not-configured';

const MAX_DETAILS = 500;

export function InquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput, unknown, InquiryData>({
    resolver: zodResolver(inquirySchema),
    mode: 'onTouched',
    defaultValues: { website: '' },
  });

  const detailsLength = (watch('details') ?? '').length;

  const onSubmit = async (data: InquiryData) => {
    setStatus('submitting');
    setErrorText('');
    try {
      await submitInquiry(data);
      setStatus('success');
      reset();
    } catch (err) {
      if (err instanceof InquiryNotConfiguredError) {
        setStatus('not-configured');
      } else {
        setStatus('error');
        setErrorText('Something went wrong sending your request. Please try again.');
      }
    }
  };

  const busy = isSubmitting || status === 'submitting';

  return (
    <form className="form" noValidate onSubmit={handleSubmit(onSubmit)} aria-describedby="form-status">
      <div className="hp-field" aria-hidden="true">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register('website')} />
        </label>
      </div>

      <div className="form__row">
        <Field id="fullName" label="Full Name" required error={errors.fullName?.message}>
          <input id="fullName" autoComplete="name" aria-invalid={!!errors.fullName} {...register('fullName')} />
        </Field>
        <Field id="email" label="Email Address" required error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register('email')} />
        </Field>
      </div>

      <div className="form__row">
        <Field id="phone" label="Phone Number" error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" placeholder="Your phone number" aria-invalid={!!errors.phone} {...register('phone')} />
        </Field>
        <Field id="eventDate" label="Event Date" required error={errors.eventDate?.message}>
          <input id="eventDate" type="date" aria-invalid={!!errors.eventDate} {...register('eventDate')} />
        </Field>
      </div>

      <div className="form__row">
        <Field id="guestCount" label="Guest Count" required error={errors.guestCount?.message}>
          <input
            id="guestCount"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="e.g., 50"
            aria-invalid={!!errors.guestCount}
            {...register('guestCount')}
          />
        </Field>
        <Field id="eventType" label="Event Type" required error={errors.eventType?.message}>
          <select id="eventType" aria-invalid={!!errors.eventType} defaultValue="" {...register('eventType')}>
            <option value="" disabled>
              Select event type
            </option>
            {eventTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="details" label="Event Details" required error={errors.details?.message}>
        <textarea
          id="details"
          rows={4}
          maxLength={MAX_DETAILS}
          placeholder="Tell us more about your event (location, setup, service needs, special requests, etc.)"
          aria-invalid={!!errors.details}
          aria-describedby="details-count"
          {...register('details')}
        />
        <span className="field__count" id="details-count">
          {detailsLength} / {MAX_DETAILS}
        </span>
      </Field>

      <div id="form-status" aria-live="polite">
        {status === 'not-configured' && (
          <p className="form-status form-status--error" role="status">
            Online inquiries aren't connected yet, so your request was not sent. Backend integration is pending. Please
            reach out to us on Instagram in the meantime.
          </p>
        )}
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
        {busy ? 'Sending…' : 'Request a Quote'} {!busy && <ArrowRight size={16} aria-hidden="true" />}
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
