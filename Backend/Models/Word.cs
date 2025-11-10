using System.ComponentModel.DataAnnotations;

namespace ELearningProj.Models
{
    public class Word
    {
        public int Id { get; set; }
       [Required(ErrorMessage = "Từ tiếng Anh là bắt buộc.")]
        [StringLength(50, ErrorMessage = "Từ tiếng Anh không được quá 50 ký tự.")]
        [Display(Name = "Từ Tiếng Anh")]
        public string EnglishWord { get; set; } = string.Empty; // Khởi tạo với string rỗng

        [Required(ErrorMessage = "Định nghĩa là bắt buộc.")]
        [StringLength(500, ErrorMessage = "Định nghĩa không được quá 500 ký tự.")]
        [Display(Name = "Định Nghĩa (Tiếng Việt)")]
        public string Definition { get; set; } = string.Empty; // Khởi tạo với string rỗng

        [Display(Name = "Ví Dụ")]
        public string? Example { get; set; } // Có thể cho phép null nếu là tùy chọn

        [Display(Name = "Bộ Từ Vựng")]
        public int VocabularySetId { get; set; }
        public VocabularySet? VocabularySet { get; set; } // Cho phép null cho navigation property
    }
}