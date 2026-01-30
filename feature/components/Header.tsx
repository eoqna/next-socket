'use client';

import { ReactNode } from 'react';

interface HeaderProps {
  title: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
}

export default function Header({ title, leftAction, rightAction }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="w-16 flex justify-start">{leftAction}</div>
        <h1 className="text-lg font-bold text-gray-900">{title}</h1>
        <div className="w-16 flex justify-end">{rightAction}</div>
      </div>
    </header>
  );
}
