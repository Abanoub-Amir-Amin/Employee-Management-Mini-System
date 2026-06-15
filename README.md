# Employee Management System (EMS)

A simple Employee Management System with a vanilla HTML/CSS/JS frontend and a .NET 9 Web API backend using EF Core 9 and SQL Server.

## Structure

```
EMS/
├── backend/    # .NET 9 Web API
└── frontend/   # index.html, style.css, app.js
```

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- SQL Server (LocalDB, Express, or full)
- EF Core CLI tools: `dotnet tool install --global dotnet-ef`

## Backend Setup

```bash
cd backend
dotnet restore
```

### 1. Set the connection string

In `appsettings.json`:

```json
"ConnectionStrings": {
  "EMSConnection": "Data Source=localhost\\SQLEXPRESS;Initial Catalog=EMSDb;Integrated Security=True; TrustServerCertificate=true"
}
```

Use `Server=(localdb)\\MSSQLLocalDB;...` if you're using LocalDB.

### 2. Create and apply migrations

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

- `migrations add` generates schema files based on models.
- `database update` creates the database (if it doesn't exist) and applies the schema (tables, keys, constraints).

For future model changes, repeat with a new name:

```bash
dotnet ef migrations add SomeChange
dotnet ef database update
```

### 3. Run the API

```bash
dotnet run
```

Default URL: `https://localhost:7178` — check Swagger at `/swagger` to confirm it's working.

### 4. Enable CORS

In `Program.cs`:

```csharp
builder.Services.AddCors(options =>
    options.AddPolicy("AllowFrontend", p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));

app.UseCors("AllowFrontend");
```

### 5. Trust the dev certificate (first time only)

```bash
dotnet dev-certs https --trust
```

## Frontend Setup

1. In `app.js`, confirm `API_BASE` matches your backend URL:
   ```javascript
   const API_BASE = "https://localhost:7178/api";
   ```
2. Open `index.html` in a browser, or serve it locally:
   ```bash
   python -m http.server 5500
   ```

## Running It

1. Start the backend (`dotnet run`)
2. Open the frontend
3. Use the Employees / Departments modules from the welcome page

## Troubleshooting

| Issue | Fix |
|---|---|
| `dotnet ef` not found | `dotnet tool install --global dotnet-ef` |
| Login/connection errors | Check connection string & that SQL Server is running |
| CORS errors | Confirm `UseCors` is set before `MapControllers()` |
| SSL errors | `dotnet dev-certs https --trust` |
| `departments.map is not a function` | `API_BASE` in `app.js` doesn't match backend port |

## Tech Stack

- **Backend:** .NET 9, ASP.NET Core, EF Core 9, SQL Server
- **Frontend:** HTML, CSS, Bootstrap 5, vanilla JS
