// Path: frontend/src/app/vocabulary-sets/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getVocabularySet, deleteWord } from '@/api/services';
import { VocabularySet, Word } from '@/types';
import {
  Container,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  Divider,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SchoolIcon from '@mui/icons-material/School';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import { useTheme } from '@mui/material/styles';

export default function VocabularySetDetails() {
  // id lúc này là params.id[0] vì nó là mảng
  const params = useParams();
  const id = params.id ? params.id[0] : null; 
  const router = useRouter();
  const [vocabularySet, setVocabularySet] = useState<VocabularySet | null>(null);
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const theme = useTheme();

  const vocabularySetId = typeof id === 'string' ? parseInt(id, 10) : undefined;

  const fetchSetAndWords = async () => {
    if (!vocabularySetId) return;

    try {
      setLoading(true);
      const setData = await getVocabularySet(vocabularySetId);
      setVocabularySet(setData);
      // Giả sử API getVocabularySet(id) đã bao gồm danh sách các từ.
      // Nếu API của bạn chỉ trả về VocabularySet mà không có words, bạn cần gọi getWords(vocabularySetId) riêng.
      setWords(setData.words || []); 
    } catch (err) {
      setError('Không thể tải chi tiết bộ từ vựng hoặc các từ liên quan.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSetAndWords();
  }, [vocabularySetId]);

  const handleDeleteWord = async (wordId: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa từ này không?')) {
      try {
        await deleteWord(wordId);
        setWords(words.filter((word) => word.id !== wordId));
      } catch (err) {
        setError('Không thể xóa từ.');
        console.error(err);
      }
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

  if (!vocabularySet) {
    return (
      <Alert severity="warning" sx={{ mt: 4 }}>
        Không tìm thấy bộ từ vựng.
      </Alert>
    );
  }

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: theme.palette.primary.dark, fontWeight: 'bold' }}>
        Chi Tiết Bộ Từ Vựng: {vocabularySet.name}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {vocabularySet.description || 'Không có mô tả.'}
      </Typography>

      <Box display="flex" gap={2} mb={4}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          component={Link}
          href={`/words/create?vocabularySetId=${vocabularySetId}`}
          sx={{ py: 1.2 }}
        >
          Thêm Từ Mới
        </Button>
        {words.length > 0 && (
          <Button
            variant="contained"
            color="secondary"
            startIcon={<SchoolIcon />}
            component={Link}
            href={`/learn/${vocabularySetId}`}
            sx={{ py: 1.2 }}
          >
            Bắt Đầu Học
          </Button>
        )}
      </Box>

      <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4, fontWeight: 'bold', color: theme.palette.text.primary }}>
        Các Từ Trong Bộ Này ({words.length})
      </Typography>
      {words.length === 0 ? (
        <Alert severity="info" sx={{ mt: 2, textAlign: 'center', py: 2 }}>
          Chưa có từ nào trong bộ từ vựng này.
        </Alert>
      ) : (
        <List sx={{ bgcolor: 'background.paper', borderRadius: '15px', overflow: 'hidden', boxShadow: 3, p: 0 }}>
          {words.map((word, index) => (
            <Box key={word.id}>
              <ListItem
                secondaryAction={
                  <Box>
                    <IconButton
                      color="info"
                      component={Link}
                      href={`/words/edit/${word.id}`}
                      sx={{ mr: 1 }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => word.id && handleDeleteWord(word.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                }
                sx={{ py: 2, px: 3 }}
              >
                <ListItemText
                  primary={<Typography variant="h6" color="primary.main" sx={{ fontWeight: 'bold' }}>{word.englishWord}</Typography>}
                  secondary={
                    <>
                      <Typography component="span" variant="body2" color="text.primary" sx={{ display: 'block' }}>
                        <span style={{ fontWeight: 600 }}>ĐN:</span> {word.definition}
                      </Typography>
                      {word.example && (
                        <Typography component="span" variant="body2" color="text.secondary" fontStyle="italic" sx={{ display: 'block', mt: 0.5 }}>
                          <span style={{ fontWeight: 600 }}>VD:</span> {word.example}
                        </Typography>
                      )}
                    </>
                  }
                />
              </ListItem>
              {index < words.length - 1 && <Divider component="li" sx={{ ml: 3 }} />}
            </Box>
          ))}
        </List>
      )}

      <Box sx={{ mt: 4 }}>
        <Button
          variant="outlined"
          color="secondary"
          startIcon={<ArrowBackIcon />}
          component={Link}
          href="/"
          sx={{ py: 1.2 }}
        >
          Trở Về Danh Sách Bộ Từ Vựng
        </Button>
      </Box>
    </Container>
  );
}
