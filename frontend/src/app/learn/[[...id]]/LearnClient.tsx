// Path: frontend/src/app/learn/[id]/page.tsx
'use client';

import { useEffect, useState, useMemo } from 'react';
import { useParams } from 'next/navigation'; // Hook để lấy tham số động từ URL
import { getVocabularySet } from '@/api/services'; // Hàm API lấy chi tiết bộ từ vựng
import { VocabularySet, Word } from '@/types'; // Import kiểu dữ liệu
import {
  Container,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
  LinearProgress, // Thanh tiến độ
  Card,
  Zoom, // Hiệu ứng zoom in/out của MUI
} from '@mui/material'; // Import các component MUI
import ArrowBackIcon from '@mui/icons-material/ArrowBack'; // Icon quay lại
import Link from 'next/link'; // Link của Next.js
import { useTheme } from '@mui/material/styles'; // Hook để truy cập theme đã cấu hình

export default function LearnVocabularySet() {
   const params = useParams();
  // id lúc này là params.id[0] vì nó là mảng
  const id = params.id ? params.id[0] : null; 
  const [vocabularySet, setVocabularySet] = useState<VocabularySet | null>(null); // State cho bộ từ vựng
  const [words, setWords] = useState<Word[]>([]); // State cho danh sách các từ
  const [currentIndex, setCurrentIndex] = useState(0); // State cho chỉ mục của từ hiện tại
  const [showDefinition, setShowDefinition] = useState(false); // State để kiểm soát hiển thị định nghĩa
  const [loading, setLoading] = useState(true); // State theo dõi trạng thái tải dữ liệu
  const [error, setError] = useState<string | null>(null); // State lưu lỗi
  const [animateWord, setAnimateWord] = useState(false); // State để kích hoạt animation cho từ
  const theme = useTheme(); // Truy cập theme

  // Chuyển ID từ string sang number
  const vocabularySetId = typeof id === 'string' ? parseInt(id, 10) : undefined;

  // Effect để fetch dữ liệu bộ từ vựng khi component mount hoặc ID thay đổi
  useEffect(() => {
    const fetchSet = async () => {
      if (!vocabularySetId) {
        setError('ID bộ từ vựng không hợp lệ.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getVocabularySet(vocabularySetId); // Gọi API lấy chi tiết bộ từ vựng
        setVocabularySet(data);
        if (data.words && data.words.length > 0) {
          // Xáo trộn các từ để tạo trải nghiệm học ngẫu nhiên
          const shuffledWords = data.words.sort(() => Math.random() - 0.5);
          setWords(shuffledWords);
          setCurrentIndex(0); // Bắt đầu từ từ đầu tiên
          setAnimateWord(true); // Kích hoạt animation cho từ đầu tiên
        } else {
          setWords([]);
          setCurrentIndex(0); // Reset index
        }
      } catch (err) {
        setError('Không thể tải bộ từ vựng để học.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSet();
  }, [vocabularySetId]);

  // useMemo để lấy từ hiện tại một cách hiệu quả
  const currentWord = useMemo(() => {
    if (currentIndex >= 0 && currentIndex < words.length) {
      return words[currentIndex];
    }
    return null;
  }, [words, currentIndex]);

  // Hàm xử lý khi click nút "Hiện Định Nghĩa"
  const handleShowDefinition = () => {
    setShowDefinition(true); // Hiển thị định nghĩa
  };

  // Hàm xử lý khi click nút "Từ Tiếp Theo"
  const handleNextWord = () => {
    setAnimateWord(false); // Tắt animation của từ hiện tại
    setTimeout(() => { // Tạm dừng một chút để animation hoàn tất trước khi chuyển từ
      setShowDefinition(false); // Ẩn định nghĩa
      if (currentIndex < words.length - 1) {
        setCurrentIndex(currentIndex + 1); // Chuyển sang từ tiếp theo
      } else {
        // Nếu đã hết từ, thông báo và quay lại từ đầu
        alert('Bạn đã hoàn thành bộ từ vựng này! Sẽ quay lại từ đầu.');
        setCurrentIndex(0);
      }
      setAnimateWord(true); // Kích hoạt animation cho từ mới
    }, 100); // Khoảng thời gian nhỏ
  };

  // Hiển thị loading khi dữ liệu đang tải
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Hiển thị lỗi nếu có
  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 4 }}>
        {error}
      </Alert>
    );
  }

  // Hiển thị cảnh báo nếu không tìm thấy bộ từ vựng
  if (!vocabularySet) {
    return (
      <Alert severity="warning" sx={{ mt: 4 }}>
        Bộ từ vựng không tồn tại.
      </Alert>
    );
  }

  // Hiển thị thông báo nếu bộ từ vựng không có từ nào để học
  if (words.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
        <Alert severity="info">
          Bộ từ vựng "{vocabularySet.name}" chưa có từ nào để học.
        </Alert>
        <Box sx={{ mt: 3 }}>
          <Button
            variant="outlined"
            color="secondary"
            startIcon={<ArrowBackIcon />}
            component={Link}
            href={`/vocabulary-sets/${vocabularySetId}`}
            sx={{ py: 1.2 }}
          >
            Trở Về
          </Button>
        </Box>
      </Container>
    );
  }

  // Tính toán tiến độ học
  const progress = ((currentIndex + 1) / words.length) * 100;

  return (
    <Container maxWidth="sm" sx={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {/* Thanh tiến độ và tiêu đề */}
      <Box mb={4}>
        <Typography variant="h5" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', color: theme.palette.text.primary }}>
          Học Từ Vựng: {vocabularySet.name}
        </Typography>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ height: 12, borderRadius: 6, bgcolor: theme.palette.grey[300], '& .MuiLinearProgress-bar': { bgcolor: theme.palette.primary.main } }}
        />
        <Typography variant="body2" color="text.secondary" align="right" mt={1}>
          @{currentIndex + 1} / {words.length}
        </Typography>
      </Box>

      {/* Card chứa từ và định nghĩa */}
      <Card sx={{ p: 4, textAlign: 'center', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* Từ tiếng Anh hiện tại với hiệu ứng Zoom */}
        <Zoom in={animateWord} timeout={300}>
          <Box>
            <Typography variant="h3" color="primary.main" sx={{ mb: 3, fontWeight: 'bold' }}>
              {currentWord?.englishWord}
            </Typography>
          </Box>
        </Zoom>

        {/* Khu vực hiển thị định nghĩa và ví dụ với hiệu ứng Zoom */}
        {showDefinition && (
          <Zoom in={showDefinition} timeout={300}>
            <Box sx={{ mt: 3, pt: 2, borderTop: '1px dashed', borderColor: theme.palette.grey[400] }}>
              <Typography variant="body2" color="text.secondary">
                Định Nghĩa:
              </Typography>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 500, color: theme.palette.text.primary }}>
                {currentWord?.definition}
              </Typography>
              {currentWord?.example && (
                <>
                  <Typography variant="body2" color="text.secondary" mt={2}>
                    Ví Dụ:
                  </Typography>
                  <Typography variant="body1" sx={{ fontStyle: 'italic', color: theme.palette.text.secondary }}>
                    {currentWord?.example}
                  </Typography>
                </>
              )}
            </Box>
          </Zoom>
        )}
        
        {/* Nút "Hiện Định Nghĩa" hoặc "Từ Tiếp Theo" */}
        <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {!showDefinition ? (
            <Button
              variant="contained"
              color="secondary" // Màu secondary cho nút "Hiện Định Nghĩa"
              size="large"
              onClick={handleShowDefinition}
              fullWidth
              sx={{ py: 1.5 }}
            >
              Hiện Định Nghĩa
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary" // Màu primary cho nút "Từ Tiếp Theo"
              size="large"
              onClick={handleNextWord}
              fullWidth
              sx={{ py: 1.5 }}
            >
              Từ Tiếp Theo
            </Button>
          )}
        </Box>
      </Card>

      {/* Nút trở về */}
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button
          variant="outlined"
          color="secondary"
          startIcon={<ArrowBackIcon />}
          component={Link}
          href={`/vocabulary-sets/${vocabularySetId}`}
          sx={{ py: 1.2 }}
        >
          Trở Về Bộ Từ Vựng
        </Button>
      </Box>
    </Container>
  );
}
