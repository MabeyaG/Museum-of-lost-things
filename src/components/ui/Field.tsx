import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import styles from './Ui.module.css'

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  multiline?: boolean
  inputProps?: InputHTMLAttributes<HTMLInputElement>
  textareaProps?: TextareaHTMLAttributes<HTMLTextAreaElement>
}

export function Field({ id, label, error, hint, multiline = false, inputProps, textareaProps }: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...textareaProps} />
      ) : (
        <input id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...inputProps} />
      )}
      {hint && <p id={`${id}-hint`} className={styles.hint}>{hint}</p>}
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </div>
  )
}
