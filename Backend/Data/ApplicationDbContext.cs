using Microsoft.EntityFrameworkCore;
using ELearningProj.Models; // Đảm bảo đã include namespace của Models

namespace ELearningProj.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // Khai báo DbSet cho từng Model để EF Core biết các bảng trong CSDL
        public DbSet<VocabularySet> VocabularySets { get; set; }
        public DbSet<Word> Words { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Cấu hình thêm cho mối quan hệ nếu cần thiết
            // (EF Core thường tự động cấu hình các mối quan hệ 1-nhiều dựa trên Conventions)
            // Ví dụ: Đảm bảo khi xóa VocabularySet thì các Word liên quan cũng bị xóa (Cascade Delete)
            modelBuilder.Entity<VocabularySet>()
                .HasMany(vs => vs.Words)
                .WithOne(w => w.VocabularySet)
                .HasForeignKey(w => w.VocabularySetId)
                .OnDelete(DeleteBehavior.Cascade); // Cấu hình cascade delete
        }
    }
}