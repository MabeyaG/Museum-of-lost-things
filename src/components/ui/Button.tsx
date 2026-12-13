import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import styles from './Ui.module.css'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet'
}

export function Button({ children, variant = 'primary', className = '', type = 'button', ...props }: PropsWithChildren<ButtonProps>) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${className}`} type={type} {...props}>
      {children}
    </button>
  )
}
