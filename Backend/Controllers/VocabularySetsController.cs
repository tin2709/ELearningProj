// ELearningProj.API/Controllers/VocabularySetsController.cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ELearningProj.Data;
using ELearningProj.Models;

namespace ELearningProj.API.Controllers
{
    [Route("api/[controller]")] // Route cơ sở cho Controller này
    [ApiController] // Đánh dấu đây là API Controller
    public class VocabularySetsController : ControllerBase // Kế thừa từ ControllerBase cho API
    {
        private readonly ApplicationDbContext _context;

        public VocabularySetsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/VocabularySets
        [HttpGet]
        public async Task<ActionResult<IEnumerable<VocabularySet>>> GetVocabularySets()
        {
            return await _context.VocabularySets.ToListAsync();
        }

        // GET: api/VocabularySets/5
        [HttpGet("{id}")]
        public async Task<ActionResult<VocabularySet>> GetVocabularySet(int id)
        {
            // Bao gồm các từ liên quan khi lấy chi tiết một bộ từ vựng
            var vocabularySet = await _context.VocabularySets
                                            .Include(vs => vs.Words)
                                            .FirstOrDefaultAsync(vs => vs.Id == id);

            if (vocabularySet == null)
            {
                return NotFound();
            }

            return vocabularySet;
        }

        // POST: api/VocabularySets
        [HttpPost]
        public async Task<ActionResult<VocabularySet>> PostVocabularySet(VocabularySet vocabularySet)
        {
            _context.VocabularySets.Add(vocabularySet);
            await _context.SaveChangesAsync();

            // Trả về 201 Created và URI của tài nguyên mới tạo
            return CreatedAtAction(nameof(GetVocabularySet), new { id = vocabularySet.Id }, vocabularySet);
        }

        // PUT: api/VocabularySets/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutVocabularySet(int id, VocabularySet vocabularySet)
        {
            if (id != vocabularySet.Id)
            {
                return BadRequest();
            }

            _context.Entry(vocabularySet).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!VocabularySetExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent(); // Trả về 204 No Content khi cập nhật thành công
        }

        // DELETE: api/VocabularySets/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteVocabularySet(int id)
        {
            var vocabularySet = await _context.VocabularySets.FindAsync(id);
            if (vocabularySet == null)
            {
                return NotFound();
            }

            _context.VocabularySets.Remove(vocabularySet);
            await _context.SaveChangesAsync();

            return NoContent(); // Trả về 204 No Content khi xóa thành công
        }

        private bool VocabularySetExists(int id)
        {
            return _context.VocabularySets.Any(e => e.Id == id);
        }
    }
}