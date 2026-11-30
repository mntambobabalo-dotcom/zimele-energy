import Arrow from './Arrow.jsx';

export default function Button({ children, href, dark = false, className = '', ...props }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      className={`button ${dark ? 'button--dark' : ''} ${className}`}
      {...(href ? { href } : { type: 'button' })}
      {...props}
    >
      {children}
      <Arrow />
    </Tag>
  );
}
