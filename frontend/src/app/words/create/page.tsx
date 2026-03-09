// frontend/src/app/words/create/page.tsx
'use client';

import { useState, Suspense } from 'react'; // Thêm Suspense ở đây
import { useRouter, useSearchParams } from 'next/navigation';
import { createWord } from '@/api/services';
import { Word } from '@/types';
import WordForm from '@/components/WordForm';
import { Container, Box, CircularProgress } from '@mui/material';

// 1. Tạo một component con chứa logic chính
function CreateWordContent() {
  const router = useRouter();
  const searchParams = useSearchParams(); // Hook này gây lỗi nếu không có Suspense
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const preselectedVocabularySetId = searchParams.get('vocabularySetId');
  const initialVocabularySetId = preselectedVocabularySetId ? parseInt(preselectedVocabularySetId, 10) : undefined;

  const handleSubmit = async (data: Omit<Word, 'id' | 'vocabularySet'>) => {
    setLoading(true);
    setError(null);
    try {
      await createWord(data);
      router.push(`/vocabulary-sets/${data.vocabularySetId}`);
    } catch (err) {
      setError('Không thể tạo từ vựng. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const backHref = initialVocabularySetId ? `/vocabulary-sets/${initialVocabularySetId}` : '/';

  return (
    <Container maxWidth="sm">
      <WordForm
        formTitle="Thêm Từ Vựng Mới"
        onSubmit={handleSubmit}
        loading={loading}
        error={error}
        backHref={backHref}
        preselectedVocabularySetId={initialVocabularySetId}
      />
    </Container>
  );
}

// 2. Component chính export ra ngoài
export default function CreateWordPage() {
  return (
    // Bao bọc bằng Suspense để Next.js chấp nhận build tĩnh
    <Suspense fallback={
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    }>
      <CreateWordContent />
    </Suspense>
  );
}