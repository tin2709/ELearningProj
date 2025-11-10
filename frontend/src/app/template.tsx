// Path: frontend/src/app/template.tsx
// KHÔNG CÓ 'use client'; ở đây, đây là một Server Component theo mặc định

import type { Metadata } from 'next';
import * as React from 'react'; // Cần React cho React.ReactNode

// Export metadata từ template.tsx (Server Component) là HỢP LỆ
export const metadata: Metadata = {
  title: 'Học Tiếng Anh - Next.js & C#',
  description: 'Ứng dụng học từ vựng tiếng Anh với Next.js và ASP.NET Core API',
};

// template.tsx component chỉ đơn giản render children của nó
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}