using System.Net.Http;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);

// Добавляем CORS
builder.Services.AddCors(options => {options.AddPolicy("AllowAll", policy => 
    {
        policy.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors("AllowAll");
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/weather", async (string city) =>
{
    var apiKey = "9566ebaa8287335e57aedef36d6ee1c3";
    var url = $"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={apiKey}&units=metric&lang=ru";

    using var client = new HttpClient();
    var response = await client.GetAsync(url);
    var json = await response.Content.ReadAsStringAsync();

    if (response.IsSuccessStatusCode)
    {
        return Results.Content(json, "application/json");
    }
    else
    {
        return Results.Json(new { cod = "404", message = "Город не найден" }, statusCode: 404);
    }
});

app.Run();