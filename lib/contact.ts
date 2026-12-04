export type ContactState = {
  status: 'idle' | 'success' | 'invalid' | 'limited' | 'error';
  errors?: Partial<Record<'name' | 'email' | 'message', true>>;
};

export const initialContactState: ContactState = { status: 'idle' };

export function validateContact(formData: FormData) {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  const values = { name: read('name'), email: read('email'), message: read('message') };
  const errors: NonNullable<ContactState['errors']> = {};
  if (values.name.length < 2 || values.name.length > 100) errors.name = true;
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = true;
  if (values.message.length < 10 || values.message.length > 3000) errors.message = true;
  return { values, errors, honeypot: read('_gotcha') };
}
