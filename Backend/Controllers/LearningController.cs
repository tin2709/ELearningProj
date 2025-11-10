using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ELearningProj.Data; 
using ELearningProj.Models; 

namespace EnglishLearningApp.Controllers
{
    public class LearningController : Controller
    {
        private readonly ApplicationDbContext _context;

        public LearningController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: Learning/Index/{id}
        // id ở đây là VocabularySetId, dùng để chọn bộ từ vựng cần học
        public async Task<IActionResult> Index(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var vocabularySet = await _context.VocabularySets
                .Include(vs => vs.Words) // Rất quan trọng: tải tất cả các từ trong bộ từ vựng
                // Sắp xếp các từ theo thứ tự để mỗi lần học không bị lặp lại thứ tự
                // Có thể sắp xếp ngẫu nhiên bằng .OrderBy(w => Guid.NewGuid())
                .FirstOrDefaultAsync(vs => vs.Id == id);

            if (vocabularySet == null)
            {
                return NotFound();
            }
            
            // Sắp xếp các từ theo thứ tự bảng chữ cái hoặc ngẫu nhiên nếu bạn muốn
            // vocabularySet.Words = vocabularySet.Words.OrderBy(w => w.EnglishWord).ToList();
            // Hoặc ngẫu nhiên:
            vocabularySet.Words = vocabularySet.Words.OrderBy(w => Guid.NewGuid()).ToList();


            return View(vocabularySet);
        }
    }
}