export function Container({ children, className = '', as = 'div', ...props }) {
  const Tag = as
  return (
    <Tag className={`zems-container ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}
