import { type ComponentType, type ReactNode } from 'react';

import { type ColorToken } from '@candidate-edge/tokens';

import { Wordmark } from '../brand/Wordmark.js';
import { ThemeToggle } from '../theme/ThemeToggle.js';
import { tokenColor } from '../internal/color.js';
import styles from './LeftRail.module.css';

export interface RailNavItem {
  key: string;
  label: string;
  href: string;
  count?: number;
  dotColor?: ColorToken;
}

export interface RailGroup {
  label?: string;
  items: RailNavItem[];
}

/** Minimal contract a link component must satisfy (e.g. Next's `Link`). */
type LinkLike = ComponentType<{ href: string; className?: string; children: ReactNode }>;

export interface LeftRailProps {
  groups: RailGroup[];
  /** `key` of the active nav item (computed from the route by the host app). */
  activeKey?: string;
  credits?: number;
  /** Optional client-router link; falls back to a plain anchor (full navigation). */
  LinkComponent?: LinkLike;
}

/**
 * The persistent 266px left rail (PRD §6.1). Framework-agnostic: it takes a nav
 * model + an optional `LinkComponent`, so the design system stays decoupled from Next.
 */
export function LeftRail({ groups, activeKey, credits, LinkComponent }: LeftRailProps) {
  const Anchor: LinkLike =
    LinkComponent ??
    (({ href, className, children }) => (
      <a href={href} className={className}>
        {children}
      </a>
    ));

  return (
    <nav className={styles.rail} aria-label="Primary">
      <div className={styles.brand}>
        <Wordmark size="nav" />
      </div>

      <div className={styles.groups}>
        {groups.map((group, gi) => (
          <div className={styles.group} key={group.label ?? `group-${gi}`}>
            {group.label ? <div className={styles.groupLabel}>{group.label}</div> : null}
            {group.items.map((item) => {
              const active = item.key === activeKey;
              const className = active ? `${styles.item} ${styles.active}` : styles.item;
              return (
                <Anchor key={item.key} href={item.href} className={className}>
                  <span
                    className={styles.dot}
                    style={{ backgroundColor: tokenColor(item.dotColor ?? 'faint') }}
                    aria-hidden="true"
                  />
                  <span className={styles.label}>{item.label}</span>
                  {item.count !== undefined ? <span className={styles.count}>{item.count}</span> : null}
                </Anchor>
              );
            })}
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <ThemeToggle />
        {credits !== undefined ? <span className={styles.credits}>{credits} CREDITS</span> : null}
      </div>
    </nav>
  );
}
