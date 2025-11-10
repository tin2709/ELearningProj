// app/words/create/page.tsx
'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createWord } from '@/api/services';
import { Word } from '@/types';
import WordForm from '@/components/WordForm';
import { Container } from '@mui/material';

export default function CreateWordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Lấy vocabularySetId từ query parameter nếu có (khi click "Thêm Từ Mới" từ trang chi tiết set)
  const preselectedVocabularySetId = searchParams.get('vocabularySetId');
  const initialVocabularySetId = preselectedVocabularySetId ? parseInt(preselectedVocabularySetId, 10) : undefined;

  const handleSubmit = async (data: Omit<Word, 'id' | 'vocabularySet'>) => {
    setLoading(true);
    setError(null);
    try {
      await createWord(data);
      // Chuyển hướng về trang chi tiết bộ từ vựng sau khi thêm từ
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