import EditSetClient from './EditSetClient';
export function generateStaticParams() { return [{ id: [] }]; }
export default function Page() { return <EditSetClient />; }