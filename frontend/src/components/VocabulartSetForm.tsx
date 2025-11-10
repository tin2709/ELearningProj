// Path: english-learning-frontend/components/VocabularySetForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { TextField, Button, Box, Typography, Alert, CircularProgress, Container } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import { VocabularySet } from '@/types'; // Import type VocabularySet

// Định nghĩa các props mà component này sẽ nhận
interface VocabularySetFormProps {
  initialData?: VocabularySet | null; // Dữ liệu ban đầu cho chế độ chỉnh sửa (optional)
  onSubmit: (data: Omit<VocabularySet, 'id' | 'words'>) => Promise<void>; // Hàm submit form
  loading: boolean; // Trạng thái loading (khi đang submit)
  error: string | null; // Thông báo lỗi từ API hoặc validation
  formTitle: string; // Tiêu đề của form (ví dụ: "Tạo Bộ Từ Vựng Mới", "Sửa Bộ Từ Vựng")
  backHref: string; // Đường dẫn để trở về
}

export default function VocabularySetForm({
  initialData,
  onSubmit,
  loading,
  error,
  formTitle,
  backHref,
}: VocabularySetFormProps) {
  // State để lưu trữ giá trị của các trường form
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [localError, setLocalError] = useState<string | null>(null); // Lỗi validation phía client

  // Cập nhật state khi initialData thay đổi (khi ở chế độ chỉnh sửa)
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDescription(initialData.description || '');
    }
  }, [initialData]);

  // Hàm xử lý khi submit form
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); // Ngăn chặn hành vi submit mặc định của trình duyệt
    setLocalError(null); // Xóa lỗi local trước đó

    // Validation phía client
    if (!name.trim()) {
      setLocalError('Tên bộ từ vựng là bắt buộc.');
      return;
    }

    // Gọi hàm onSubmit được truyền từ component cha
    try {
      await onSubmit({ name, description });
    } catch (err) {
      // Lỗi từ onSubmit sẽ được component cha xử lý thông qua prop 'error'
      console.error("Form submission error caught in component:", err);
    }
  };

  return (
    <Container maxWidth="sm"> {/* Giới hạn chiều rộng form */}
      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        noValidate 
        sx={{ 
          mt: 4, 
          p: 4, 
          bgcolor: 'background.paper', 
          borderRadius: '15px', 
          boxShadow: 3 
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', mb: 4 }}>
          {formTitle}
        </Typography>
        
        {/* Hiển thị lỗi từ validation client-side hoặc lỗi từ API */}
        {(localError || error) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {localError || error}
          </Alert>
        )}

        {/* Trường nhập tên bộ từ vựng */}
        <TextField
          margin="normal"
          required
          fullWidth
          id="name"
          label="Tên Bộ Từ Vựng"
          name="name"
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        {/* Trường nhập mô tả */}
        <TextField
          margin="normal"
          fullWidth
          id="description"
          label="Mô Tả"
          name="description"
          multiline // Cho phép nhiều dòng
          rows={4} // Số dòng hiển thị mặc định
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          sx={{ mb: 3 }}
        />
        
        {/* Nút Submit */}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          // Hiển thị CircularProgress nếu đang loading
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
          sx={{ py: 1.5, mb: 2 }}
          disabled={loading} // Vô hiệu hóa nút khi đang loading
        >
          {loading ? 'Đang lưu...' : 'Lưu'}
        </Button>
        
        {/* Nút Trở Về */}
        <Button
          fullWidth
          variant="outlined"
          color="secondary"
          startIcon={<ArrowBackIcon />}
          component={Link} // Sử dụng Link từ Next.js
          href={backHref}
          sx={{ py: 1.5 }}
          disabled={loading}
        >
          Trở Về
        </Button>
      </Box>
    </Container>
  );
}