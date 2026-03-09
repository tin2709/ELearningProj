import EditWordClient from './EditWordClient';
export function generateStaticParams() { return [{ id: [] }]; }
export default function Page() { return <EditWordClient />; }