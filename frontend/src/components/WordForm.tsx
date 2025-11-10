// components/WordForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Alert, CircularProgress, MenuItem } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import { Word, VocabularySet } from '@/types/index';
import { getVocabularySets } from '@/api/services'; // Để lấy danh sách bộ từ vựng

interface WordFormProps {
  initialData?: Word | null; // Dữ liệu ban đầu cho chế độ chỉnh sửa
  onSubmit: (data: Omit<Word, 'id' | 'vocabularySet'>) => Promise<void>;
  loading: boolean;
  error: string | null;
  formTitle: string;
  backHref: string;
  preselectedVocabularySetId?: number; // ID bộ từ vựng được chọn trước (khi thêm từ từ trang chi tiết set)
}

export default function WordForm({
  initialData,
  onSubmit,
  loading,
  error,
  formTitle,
  backHref,
  preselectedVocabularySetId,
}: WordFormProps) {
  const [englishWord, setEnglishWord] = useState(initialData?.englishWord || '');
  const [definition, setDefinition] = useState(initialData?.definition || '');
  const [example, setExample] = useState(initialData?.example || '');
  const [vocabularySetId, setVocabularySetId] = useState<number | ''>(
    initialData?.vocabularySetId || preselectedVocabularySetId || ''
  );
  const [vocabularySets, setVocabularySets] = useState<VocabularySet[]>([]);
  const [formLocalError, setFormLocalError] = useState<string | null>(null); // Validation error nội bộ của form
  const [fetchSetsError, setFetchSetsError] = useState<string | null>(null); // Lỗi khi fetch sets
  const [fetchSetsLoading, setFetchSetsLoading] = useState(true);

  useEffect(() => {
    // Tải danh sách bộ từ vựng khi component mount
    const fetchSets = async () => {
      try {
        setFetchSetsLoading(true);
        const sets = await getVocabularySets();
        setVocabularySets(sets);
        // Nếu có preselectedVocabularySetId mà form đang tạo mới và chưa chọn set nào, thì chọn nó
        if (preselectedVocabularySetId && !initialData && !vocabularySetId) {
          setVocabularySetId(preselectedVocabularySetId);
        }
      } catch (err) {
        setFetchSetsError('Không thể tải danh sách bộ từ vựng.');
        console.error('Error fetching vocabulary sets:', err);
      } finally {
        setFetchSetsLoading(false);
      }
    };
    fetchSets();
  }, [initialData, preselectedVocabularySetId, vocabularySetId]); // Chỉ chạy 1 lần khi mount hoặc khi preselectedId thay đổi

  useEffect(() => {
    if (initialData) {
      setEnglishWord(initialData.englishWord);
      setDefinition(initialData.definition);
      setExample(initialData.example || '');
      setVocabularySetId(initialData.vocabularySetId);
    }
  }, [initialData]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormLocalError(null);

    // Client-side validation
    if (!englishWord.trim()) {
      setFormLocalError('Từ tiếng Anh là bắt buộc.');
      return;
    }
    if (!definition.trim()) {
      setFormLocalError('Định nghĩa là bắt buộc.');
      return;
    }
    if (vocabularySetId === '') {
      setFormLocalError('Vui lòng chọn một bộ từ vựng.');
      return;
    }

    try {
      await onSubmit({
        englishWord,
        definition,
        example,
        vocabularySetId: vocabularySetId as number, // Ép kiểu vì đã kiểm tra không rỗng
      });
    } catch (err) {
      console.error("Form submission error caught in component:", err);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', mb: 4 }}>
        {formTitle}
      </Typography>
      {(formLocalError || error) && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {formLocalError || error}
        </Alert>
      )}
      <TextField
        margin="normal"
        required
        fullWidth
        id="englishWord"
        label="Từ Tiếng Anh"
        name="englishWord"
        autoFocus
        value={englishWord}
        onChange={(e) => setEnglishWord(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        id="definition"
        label="Định Nghĩa (Tiếng Việt)"
        name="definition"
        multiline
        rows={3}
        value={definition}
        onChange={(e) => setDefinition(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        margin="normal"
        fullWidth
        id="example"
        label="Ví Dụ"
        name="example"
        multiline
        rows={4}
        value={example}
        onChange={(e) => setExample(e.target.value)}
        sx={{ mb: 3 }}
      />
      {fetchSetsLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
          <CircularProgress size={24} />
        </Box>
      ) : fetchSetsError ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {fetchSetsError}
        </Alert>
      ) : (
        <TextField
          select
          margin="normal"
          required
          fullWidth
          id="vocabularySetId"
          label="Bộ Từ Vựng"
          name="vocabularySetId"
          value={vocabularySetId}
          onChange={(e) => setVocabularySetId(parseInt(e.target.value, 10))}
          sx={{ mb: 3 }}
          disabled={!!preselectedVocabularySetId && !initialData} // Không cho đổi set nếu đã được chọn trước và đang tạo mới
        >
          <MenuItem value="">
            <em>Chọn Bộ Từ Vựng</em>
          </MenuItem>
          {vocabularySets.map((set) => (
            <MenuItem key={set.id} value={set.id}>
              {set.name}
            </MenuItem>
          ))}
        </TextField>
      )}

      <Button
        type="submit"
        fullWidth
        variant="contained"
        color="primary"
        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
        sx={{ py: 1.5, mb: 2 }}
        disabled={loading || fetchSetsLoading}
      >
        {loading ? 'Đang lưu...' : 'Lưu Từ Vựng'}
      </Button>
      <Button
        fullWidth
        variant="outlined"
        color="secondary"
        startIcon={<ArrowBackIcon />}
        component={Link}
        href={backHref}
        sx={{ py: 1.5 }}
        disabled={loading}
      >
        Trở Về
      </Button>
    </Box>
  );
}