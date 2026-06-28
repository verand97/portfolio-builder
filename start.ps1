# Start script for Portfolio CMS
Write-Host "Starting Docker Compose (Postgres & Redis)..." -ForegroundColor Cyan
docker-compose up -d

Write-Host "Please wait a moment for databases to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host "Starting Django Backend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; .\venv\Scripts\activate; python manage.py migrate; python manage.py runserver"

Write-Host "Starting Vite Frontend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "Services started!" -ForegroundColor Green
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend: http://localhost:8000"
