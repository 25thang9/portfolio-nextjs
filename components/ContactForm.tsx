'use client';

import { useActionState, useState } from 'react';
import { Check, Send, X } from 'lucide-react';
import { sendContact } from '@/app/actions/contact';
import { initialContactState, type ContactState } from '@/lib/contact';
import { useLanguage } from '@/components/LanguageProvider';
import styles from '@/app/contact/Contact.module.css';

const empty = { name: '', email: '', message: '' };

export default function ContactForm() {
  const { locale } = useLanguage();
  const text = (vi: string, en: string) => locale === 'vi' ? vi : en;
  const [values, setValues] = useState(empty);
  const [showToast, setShowToast] = useState(false);
  const [state, action, pending] = useActionState(async (_previous: ContactState, data: FormData) => {
    setShowToast(false);
    let result: ContactState;
    try { result = await sendContact(data); }
    catch { result = { status: 'error' }; }
    if (result.status === 'success') setValues(empty);
    setShowToast(true);
    return result;
  }, initialContactState);

  const errors = state.errors ?? {};
  const notice = {
    idle: '',
    success: text('Tin nhắn đã được gửi thành công!', 'Your message has been submitted successfully!'),
    invalid: text('Vui lòng kiểm tra lại thông tin bên dưới.', 'Please check the information below.'),
    limited: text('Đã đạt giới hạn gửi. Vui lòng thử lại sau.', 'Submission limit reached. Please try again later.'),
    error: text('Chưa gửi được tin nhắn. Vui lòng thử lại hoặc liên hệ qua LinkedIn.', 'Message not confirmed. Please try again or contact me via LinkedIn.'),
  }[state.status];

  return (
    <section className={styles.panel} aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">{text('Gửi tin nhắn', 'Send a message')}</h2>
      <p className={styles.description}>{text('Điền thông tin bên dưới để gửi lời nhắn cho mình.', 'Fill in the form below to get in touch.')}</p>
      <form action={action} className={styles.form} aria-busy={pending}>
        <fieldset disabled={pending} className={styles.fields}>
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-name">{text('Họ và tên', 'Full name')}</label>
            <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100}
              placeholder={text('Nhập họ và tên', 'Enter your full name')} value={values.name}
              onChange={event => setValues(v => ({ ...v, name: event.target.value }))}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} />
            {errors.name && <small className={styles.error} id="contact-name-error">{text('Tên cần từ 2 đến 100 ký tự.', 'Name must contain 2–100 characters.')}</small>}
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254}
              placeholder="example@email.com" value={values.email}
              onChange={event => setValues(v => ({ ...v, email: event.target.value }))}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? 'contact-email-error' : undefined} />
            {errors.email && <small className={styles.error} id="contact-email-error">{text('Email chưa hợp lệ.', 'Enter a valid email address.')}</small>}
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-message">{text('Nội dung', 'Message')}</label>
            <textarea id="contact-message" name="message" rows={6} required minLength={10} maxLength={3000}
              placeholder={text('Nhập nội dung tin nhắn...', 'Write your message...')} value={values.message}
              onChange={event => setValues(v => ({ ...v, message: event.target.value }))}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
            {errors.message && <small className={styles.error} id="contact-message-error">{text('Nội dung cần từ 10 đến 3000 ký tự.', 'Message must contain 10–3000 characters.')}</small>}
          </div>
          <p className={styles.privacy}>{text('Thông tin bạn nhập được chuyển qua Formspree để mình có thể phản hồi. Không gửi thông tin nhạy cảm.', 'Your information is sent through Formspree so I can reply. Please do not include sensitive information.')}</p>
          <button type="submit" className={`portfolio-button primary ${styles.submit}`} disabled={pending}>
            <Send size={18} aria-hidden="true" />{pending ? text('Đang gửi...', 'Sending...') : text('Gửi tin nhắn', 'Send message')}
          </button>
        </fieldset>
      </form>
      {showToast && notice && !pending && (
        <div className={`${styles.toast} ${state.status === 'success' ? styles.success : styles.failure}`} role={state.status === 'success' ? 'status' : 'alert'}>
          {state.status === 'success' && <Check size={20} aria-hidden="true" />}
          <span>{notice}</span>
          <button type="button" onClick={() => setShowToast(false)} aria-label={text('Đóng thông báo', 'Dismiss notification')}><X size={18} aria-hidden="true" /></button>
        </div>
      )}
    </section>
  );
}
