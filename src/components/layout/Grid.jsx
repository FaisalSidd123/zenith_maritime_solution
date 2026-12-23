export function Grid({ children, className = '', as = 'div', ...props }) {
  const Tag = as
  return (
    <Tag className={`zems-grid ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}
