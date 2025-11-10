// Path: frontend/src/app/vocabulary-sets/create/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Hook để điều hướng
import { createVocabularySet } from '@/api/services'; // Hàm API tạo bộ từ vựng
import { VocabularySet } from '@/types'; // Import kiểu dữ liệu
import VocabularySetForm from '@/components/VocabulartSetForm'; // Import form component
import { Container } from '@mui/material'; // Container của MUI để giới hạn chiều rộng

export default function CreateVocabularySetPage() {
  const router = useRouter(); // Khởi tạo router
  const [loading, setLoading] = useState(false); // State theo dõi trạng thái loading khi submit form
  const [error, setError] = useState<string | null>(null); // State lưu lỗi từ API

  // Hàm xử lý submit form, nhận dữ liệu từ VocabularySetForm
  const handleSubmit = async (data: Omit<VocabularySet, 'id' | 'words'>) => {
    setLoading(true); // Bắt đầu loading
    setError(null); // Xóa lỗi cũ
    try {
      await createVocabularySet(data); // Gọi API tạo bộ từ vựng
      router.push('/'); // Điều hướng về trang chủ (danh sách bộ từ vựng) sau khi thành công
    } catch (err) {
      setError('Không thể tạo bộ từ vựng. Vui lòng thử lại.'); // Lưu lỗi nếu có
      console.error(err);
    } finally {
      setLoading(false); // Kết thúc loading
    }
  };

  return (
    // Component VocabularySetForm đã có Container riêng bên trong
    <VocabularySetForm
      formTitle="Tạo Bộ Từ Vựng Mới" // Tiêu đề form
      onSubmit={handleSubmit} // Hàm xử lý submit
      loading={loading} // Trạng thái loading
      error={error} // Thông báo lỗi
      backHref="/" // Đường dẫn trở về trang chủ
      initialData={null} // Không có dữ liệu ban đầu vì là form tạo mới
    />
  );
}