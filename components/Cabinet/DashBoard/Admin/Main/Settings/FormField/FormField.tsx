import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './FormField.module.scss';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  children?: ReactNode;
}

const FormField = ({ label, error, children, ...inputProps }: FormFieldProps) => (
  <label className={styles.field}>
    <span className={styles.label}>{label}</span>
    <input className={styles.input} aria-invalid={!!error} {...inputProps} />
    {children}
    {error && <span className={styles.error}>{error}</span>}
  </label>
);

export default FormField;
