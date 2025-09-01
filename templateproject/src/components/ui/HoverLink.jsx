import Link from 'next/link';
import React from 'react';

function HoverLink({ href, children, className = '', ...props }) {
  const baseClasses = 'font-medium text-primary hover:text-primary-hover hover:underline transition-colors';

  // Combine the base styles with any custom classes passed in.
  const finalClasses = `${baseClasses} ${className}`.trim();

  return (
    <Link
      href={href}
      className={finalClasses}
      {...props} // Pass down any other props (e.g., target="_blank", rel="noopener")
    >
      {children}
    </Link>
  );
}

export default HoverLink;