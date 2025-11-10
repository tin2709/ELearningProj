// Path: frontend/src/types/index.ts

// Định nghĩa interface cho một Bộ Từ Vựng (VocabularySet)
export interface VocabularySet {
  id?: number; // ID là tùy chọn (optional) vì nó sẽ được backend tạo khi tạo mới.
  name: string; // Tên bộ từ vựng là bắt buộc.
  description: string; // Mô tả là bắt buộc.
  // Nếu backend API của bạn bao gồm danh sách các từ trong VocabularySet khi GET chi tiết,
  words?: Word[];
}

// Định nghĩa interface cho một Từ (Word)
export interface Word {
  id?: number; // ID là tùy chọn.
  englishWord: string; // Từ tiếng Anh là bắt buộc.
  definition: string; // Định nghĩa là bắt buộc.
  example?: string; // Ví dụ là tùy chọn.
  vocabularySetId: number; // ID của bộ từ vựng mà từ này thuộc về (khóa ngoại).
  // vocabularySet?: VocabularySet; // Navigation property, thường không cần thiết ở frontend nếu đã fetch set riêng.
}