// Path: frontend/src/api/services.ts
import axiosInstance from './axiosInstance'; // Import instance Axios đã cấu hình
import { VocabularySet, Word } from '@/types'; // Import các interfaces đã định nghĩa từ '@/types'

// ------------ VocabularySet Services ------------
/**
 * Lấy tất cả các bộ từ vựng từ API.
 * @returns Mảng các VocabularySet.
 */
export const getVocabularySets = async (): Promise<VocabularySet[]> => {
  const response = await axiosInstance.get<VocabularySet[]>('/VocabularySets');
  return response.data;
};

/**
 * Lấy chi tiết một bộ từ vựng theo ID.
 * @param id ID của bộ từ vựng.
 * @returns Đối tượng VocabularySet.
 */
export const getVocabularySet = async (id: number): Promise<VocabularySet> => {
  const response = await axiosInstance.get<VocabularySet>(`/VocabularySets/${id}`);
  return response.data;
};

/**
 * Tạo một bộ từ vựng mới.
 * @param set Dữ liệu của bộ từ vựng cần tạo (không bao gồm id và words).
 * @returns Đối tượng VocabularySet vừa được tạo.
 */
export const createVocabularySet = async (set: Omit<VocabularySet, 'id' | 'words'>): Promise<VocabularySet> => {
  const response = await axiosInstance.post<VocabularySet>('/VocabularySets', set);
  return response.data;
};

/**
 * Cập nhật một bộ từ vựng hiện có.
 * @param id ID của bộ từ vựng cần cập nhật.
 * @param set Dữ liệu cập nhật của bộ từ vựng (không bao gồm words).
 * @returns Không trả về dữ liệu (void) nếu thành công.
 */
export const updateVocabularySet = async (id: number, set: Omit<VocabularySet, 'words'>): Promise<void> => {
  await axiosInstance.put<void>(`/VocabularySets/${id}`, set);
};

/**
 * Xóa một bộ từ vựng theo ID.
 * @param id ID của bộ từ vựng cần xóa.
 * @returns Không trả về dữ liệu (void) nếu thành công.
 */
export const deleteVocabularySet = async (id: number): Promise<void> => {
  await axiosInstance.delete<void>(`/VocabularySets/${id}`);
};

// ------------ Word Services ------------
/**
 * Lấy tất cả các từ, có thể lọc theo ID của bộ từ vựng.
 * @param vocabularySetId (Tùy chọn) ID của bộ từ vựng để lọc.
 * @returns Mảng các Word.
 */
export const getWords = async (vocabularySetId?: number): Promise<Word[]> => {
  const url = vocabularySetId ? `/Words?vocabularySetId=${vocabularySetId}` : '/Words';
  const response = await axiosInstance.get<Word[]>(url);
  return response.data;
};

/**
 * Lấy chi tiết một từ theo ID.
 * @param id ID của từ.
 * @returns Đối tượng Word.
 */
export const getWord = async (id: number): Promise<Word> => {
  const response = await axiosInstance.get<Word>(`/Words/${id}`);
  return response.data;
};

/**
 * Tạo một từ mới.
 * @param word Dữ liệu của từ cần tạo (không bao gồm id và vocabularySet).
 * @returns Đối tượng Word vừa được tạo.
 */
export const createWord = async (word: Omit<Word, 'id' | 'vocabularySet'>): Promise<Word> => {
  const response = await axiosInstance.post<Word>('/Words', word);
  return response.data;
};

/**
 * Cập nhật một từ hiện có.
 * @param id ID của từ cần cập nhật.
 * @param word Dữ liệu cập nhật của từ (không bao gồm vocabularySet).
 * @returns Không trả về dữ liệu (void) nếu thành công.
 */
export const updateWord = async (id: number, word: Omit<Word, 'vocabularySet'>): Promise<void> => {
  await axiosInstance.put<void>(`/Words/${id}`, word);
};

/**
 * Xóa một từ theo ID.
 * @param id ID của từ cần xóa.
 * @returns Không trả về dữ liệu (void) nếu thành công.
 */
export const deleteWord = async (id: number): Promise<void> => {
  await axiosInstance.delete<void>(`/Words/${id}`);
};