import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/format';

const variants = {
  primary: 'btn-primary',
  dark: 'btn-dark',
  outline: 'btn-outline',
};

// Button with built-in micro-interaction (tap/hover scale).
export default function Button({
  as = 'button',
  to,
  href,
  variant = 'primary',
  size,
  className,
  children,
  ...props
}) {
  const classes = cn('btn', variants[variant], size === 'lg' && 'btn-lg', className);
  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }
  const Tag = motion[as] || motion.button;
  return (
    <Tag className={classes} {...motionProps} {...props}>
      {children}
    </Tag>
  );
}
