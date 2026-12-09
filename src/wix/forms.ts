import { wixFetch } from './client';
import { WIX_FORM_FIELDS, WIX_FORM_ID } from './config';

export interface WixFormField {
  target: string;
  label?: string;
  placeholder?: string;
  required: boolean;
  options?: Array<{ label: string; value: string }>;
  minLength?: number;
  maxLength?: number;
  minimum?: number;
  maximum?: number;
}

export interface WixFormSchema {
  submitText?: string;
  /** Keyed by the field's target, e.g. `full_name_nskryq`. */
  fields: Record<string, WixFormField>;
}

const INPUT_BLOCK: Record<string, string> = {
  STRING: 'stringOptions',
  NUMBER: 'numberOptions',
  BOOLEAN: 'booleanOptions',
  ARRAY: 'arrayOptions',
};

const COMPONENT_BLOCK: Record<string, string> = {
  TEXT_INPUT: 'textInputOptions',
  TEXT_AREA: 'textInputOptions',
  PHONE_INPUT: 'phoneInputOptions',
  NUMBER_INPUT: 'numberInputOptions',
  DATE_PICKER: 'datePickerOptions',
  DROPDOWN: 'dropdownOptions',
};

type Json = Record<string, any>;

/**
 * Reads the live form, so its labels, placeholders, required flags and the Event Type choices
 * come from Forms & Submissions in the dashboard rather than from this code.
 */
export async function loadFormSchema(): Promise<WixFormSchema> {
  const res = await wixFetch<{ form?: Json }>(`/form-schema-service/v4/forms/${WIX_FORM_ID}`, { method: 'GET' });
  const form = res.form;
  if (!form) throw new Error('The inquiry form was not found on the site.');

  const fields: Record<string, WixFormField> = {};
  let submitText: string | undefined;

  for (const field of (form.formFields ?? []) as Json[]) {
    if (field.fieldType === 'DISPLAY') {
      submitText = field.displayOptions?.pageNavigationOptions?.submitText ?? submitText;
      continue;
    }
    const input = field.inputOptions;
    if (!input) continue;

    const block = input[INPUT_BLOCK[input.inputType] ?? ''] as Json | undefined;
    const component = block ? (block[COMPONENT_BLOCK[block.componentType] ?? ''] as Json | undefined) : undefined;
    const validation = (block?.validation ?? {}) as Json;

    fields[input.target] = {
      target: input.target,
      label: typeof component?.label === 'string' ? component.label : undefined,
      placeholder: component?.placeholder,
      required: !!input.required,
      options: Array.isArray(component?.options)
        ? component.options.map((o: Json) => ({ label: o.label ?? o.value, value: o.value }))
        : undefined,
      minLength: validation.minLength,
      maxLength: validation.maxLength,
      minimum: validation.minimum,
      maximum: validation.maximum,
    };
  }

  return { submitText, fields };
}

export interface InquiryValues {
  fullName: string;
  email: string;
  phone?: string;
  eventDate: string;
  guestCount: number;
  eventType: string;
  eventLocation?: string;
  details: string;
}

/** Creates a submission in Forms & Submissions, which also triggers the site's email automation. */
export async function submitInquiry(values: InquiryValues): Promise<string> {
  const submissions: Record<string, unknown> = {
    [WIX_FORM_FIELDS.fullName]: values.fullName,
    [WIX_FORM_FIELDS.email]: values.email,
    [WIX_FORM_FIELDS.eventDate]: values.eventDate,
    [WIX_FORM_FIELDS.guestCount]: values.guestCount,
    [WIX_FORM_FIELDS.eventType]: values.eventType,
    [WIX_FORM_FIELDS.details]: values.details,
  };
  if (values.phone) submissions[WIX_FORM_FIELDS.phone] = values.phone;
  if (values.eventLocation) submissions[WIX_FORM_FIELDS.eventLocation] = values.eventLocation;

  const res = await wixFetch<{ submission?: { id?: string } }>('/form-submission-service/v4/submissions', {
    method: 'POST',
    body: JSON.stringify({ submission: { formId: WIX_FORM_ID, submissions } }),
  });

  const id = res.submission?.id;
  if (!id) throw new Error('Wix accepted the request but returned no submission.');
  return id;
}
