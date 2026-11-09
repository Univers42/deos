'use client';
// Every "Register interest" link carries the chosen finish (contracts/home.md § 00, § 06; AC-V6).
import Link from 'next/link';
import type { ReactNode } from 'react';
import { registerHref, useFinish } from '../FinishProvider';

export function RegisterLink({ className, children }: { className?: string; children: ReactNode }) {
  const { finish } = useFinish();
  return (
    <Link className={className} href={registerHref(finish)}>
      {children}
    </Link>
  );
}
