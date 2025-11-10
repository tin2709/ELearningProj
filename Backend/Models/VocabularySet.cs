using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ELearningProj.Models
{
    public class VocabularySet
    {
  public int Id { get; set; }

        [Required(ErrorMessage = "Tên bộ từ vựng là bắt buộc.")]
        [StringLength(100, ErrorMessage = "Tên không được quá 100 ký tự.")]
        [Display(Name = "Tên Bộ Từ Vựng")]
        public string Name { get; set; } = string.Empty; // Khởi tạo với string rỗng

        [Display(Name = "Mô Tả")]
        public string? Description { get; set; } // Có thể cho phép null nếu là tùy chọn

        public ICollection<Word> Words { get; set; } = new List<Word>(); // Khởi tạo với list rỗng
    }
}