// Path: frontend/src/app/vocabulary-sets/edit/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getVocabularySet, updateVocabularySet } from '@/api/services';
import { VocabularySet } from '@/types';
import VocabularySetForm from '@/components/VocabulartSetForm';
import { Container, Box, CircularProgress, Alert } from '@mui/material';

export default function EditVocabularySetPage() {
  const params = useParams();
  const id = params.id ? params.id[0] : null; 
  const router = useRouter();
  const [initialData, setInitialData] = useState<VocabularySet | null>(null); // Dữ liệu ban đầu của bộ từ vựng
  const [loading, setLoading] = useState(true); // Trạng thái tải dữ liệu ban đầu
  const [error, setError] = useState<string | null>(null); // Lỗi khi tải dữ liệu
  const [formLoading, setFormLoading] = useState(false); // Trạng thái loading khi submit form

  const vocabularySetId = typeof id === 'string' ? parseInt(id, 10) : undefined; // Chuyển ID sang số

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
        setInitialData(data); // Lưu dữ liệu vào state
      } catch (err) {
        setError('Không thể tải dữ liệu bộ từ vựng để chỉnh sửa.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSet();
  }, [vocabularySetId]);

  // Hàm xử lý submit form, nhận dữ liệu từ VocabularySetForm
  const handleSubmit = async (data: Omit<VocabularySet, 'id' | 'words'>) => {
    if (!vocabularySetId) return; // Đảm bảo có ID

    setFormLoading(true); // Bắt đầu loading cho form
    setError(null); // Xóa lỗi cũ
    try {
      const updatedSet: Omit<VocabularySet, 'words'> = { id: vocabularySetId, ...data }; // Tạo đối tượng cập nhật
      await updateVocabularySet(vocabularySetId, updatedSet); // Gọi API cập nhật
      router.push(`/vocabulary-sets/${vocabularySetId}`); // Điều hướng về trang chi tiết sau khi sửa
    } catch (err) {
      setError('Không thể cập nhật bộ từ vựng. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setFormLoading(false); // Kết thúc loading
    }
  };

  // Hiển thị loading khi đang tải dữ liệu ban đầu
  if (loading) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress color="primary" />
        </Box>
      </Container>
    );
  }

  // Hiển thị lỗi nếu có lỗi khi tải dữ liệu ban đầu
  if (error) {
    return (
      <Container maxWidth="sm">
        <Alert severity="error" sx={{ mt: 4 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  // Hiển thị cảnh báo nếu không tìm thấy dữ liệu ban đầu
  if (!initialData) {
    return (
      <Container maxWidth="sm">
        <Alert severity="warning" sx={{ mt: 4 }}>
          Không tìm thấy bộ từ vựng để chỉnh sửa.
        </Alert>
      </Container>
    );
  }

  return (
    // Sử dụng VocabularySetForm component
    <VocabularySetForm
      formTitle={`Sửa Bộ Từ Vựng: ${initialData.name}`} // Tiêu đề form
      initialData={initialData} // Dữ liệu ban đầu
      onSubmit={handleSubmit} // Hàm xử lý submit
      loading={formLoading} // Trạng thái loading của form
      error={error} // Thông báo lỗi
      backHref={`/vocabulary-sets/${vocabularySetId}`} // Đường dẫn trở về
    />
  );
}
