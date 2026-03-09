// app/words/edit/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getWord, updateWord } from '@/api/services';
import { Word } from '@/types';
import WordForm from '@/components/WordForm';
import { Container, Box, CircularProgress, Alert } from '@mui/material';

export default function EditWordPage() {
   const params = useParams();
  const id = params.id ? params.id[0] : null; 
  const router = useRouter();
  const [initialData, setInitialData] = useState<Word | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const wordId = typeof id === 'string' ? parseInt(id, 10) : undefined;

  useEffect(() => {
    const fetchWord = async () => {
      if (!wordId) {
        setError('ID từ vựng không hợp lệ.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const data = await getWord(wordId);
        setInitialData(data);
      } catch (err) {
        setError('Không thể tải dữ liệu từ vựng để chỉnh sửa.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWord();
  }, [wordId]);

  const handleSubmit = async (data: Omit<Word, 'id' | 'vocabularySet'>) => {
    if (!wordId) return;

    setFormLoading(true);
    setError(null);
    try {
      const updatedWord: Omit<Word, 'vocabularySet'> = { id: wordId, ...data };
      await updateWord(wordId, updatedWord);
      // Quay về trang chi tiết bộ từ vựng của từ này
      router.push(`/vocabulary-sets/${data.vocabularySetId}`);
    } catch (err) {
      setError('Không thể cập nhật từ vựng. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 4 }}>
        {error}
      </Alert>
    );
  }

  if (!initialData) {
    return (
      <Alert severity="warning" sx={{ mt: 4 }}>
        Không tìm thấy từ vựng để chỉnh sửa.
      </Alert>
    );
  }

  // Determine backHref: either to the word's vocabulary set or to the home page if set not available
  const backHref = initialData.vocabularySetId ? `/vocabulary-sets/${initialData.vocabularySetId}` : '/';

  return (
    <Container maxWidth="sm">
      <WordForm
        formTitle={`Sửa Từ Vựng: ${initialData.englishWord}`}
        initialData={initialData}
        onSubmit={handleSubmit}
        loading={formLoading}
        error={error}
        backHref={backHref}
      />
    </Container>
  );
}
