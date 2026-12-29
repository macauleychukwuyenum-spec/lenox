import logo from '../../logo.png'

export function Brand({ className = '' }: { className?: string }) {
  return <img className={`brand ${className}`} src={logo} alt="LENOX Properties" />
}
