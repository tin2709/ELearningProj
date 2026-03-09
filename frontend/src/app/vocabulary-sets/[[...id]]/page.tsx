import VocabularySetClient from './VocabularySetClient';
export function generateStaticParams() { return [{ id: [] }]; }
export default function Page() { return <VocabularySetClient />; }