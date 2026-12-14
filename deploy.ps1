# 1. בדיקה ועדכון GitHub
Write-Host "--- Checking for changes... ---" -ForegroundColor Yellow
$changes = git status --porcelain
if ($changes) {
    git add .
    git commit -m "Auto-update: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
    git push
    Write-Host "--- GitHub Updated! ---" -ForegroundColor Green
} else {
    Write-Host "--- No changes to push to GitHub. ---" -ForegroundColor Gray
}

# 2. בניית האתר (בדיקה מקומית שהבנייה עוברת)
Write-Host "--- Building the project... ---" -ForegroundColor Cyan
npm run build

# 3. הפריסה עצמה: Render מעלה את האתר לבד אחרי כל push ל-GitHub
Write-Host "--- ALL DONE! Render will deploy dgazit.tech automatically. ---" -ForegroundColor Green