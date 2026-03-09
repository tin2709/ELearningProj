// src/app/learn/[[...id]]/page.tsx
import LearnClient from './LearnClient';

// Hàm này giúp Next.js hiểu rằng cần build ra ít nhất 1 file tĩnh cho trang này
export function generateStaticParams() {
  return [{ id: [] }]; 
}

export default function Page() {
  return <LearnClient />;
}