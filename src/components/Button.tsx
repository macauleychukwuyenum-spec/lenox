import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'primary' | 'outline' | 'light' }
export function Button({ variant = 'primary', className = '', children, ...props }: Props) {
  return <a className={`button button-${variant} ${className}`} {...props}>{children}</a>
}
