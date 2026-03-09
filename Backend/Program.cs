using Microsoft.EntityFrameworkCore;
using ELearningProj.Data; // Thêm namespace này

var builder = WebApplication.CreateBuilder(args);

// Thêm các dịch vụ vào DI container.
builder.Services.AddControllersWithViews();

// Cấu hình DbContext cho MySQL
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString))); // Sử dụng Pomelo.EntityFrameworkCore.MySql

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

// Đặt route mặc định để khi chạy ứng dụng sẽ vào trang danh sách bộ từ vựng
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=VocabularySets}/{action=Index}/{id?}");
    
app.MapFallbackToFile("index.html"); 

app.Run();