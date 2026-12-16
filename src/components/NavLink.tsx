import type { ReactNode } from 'react';
import { scrollToId } from '../util';

export default function NavLink({ id, className, children, onNavigate, current }: {
  id: string; className?: string; children: ReactNode; onNavigate?: () => void; current?: boolean;
}) {
  return (
    <a
      href={`#${id}`}
      className={className}
      aria-current={current ? 'page' : undefined}
      onClick={(e) => { e.preventDefault(); onNavigate?.(); scrollToId(id); }}
    >
      {children}
    </a>
  );
}
