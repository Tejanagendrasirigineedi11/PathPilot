# PathPilot — Push to GitHub
# Run this from PowerShell inside C:\Users\tejan\Downloads\PathPilot

$repoUrl = "https://github.com/Tejanagendrasirigineedi11/PathPilot.git"

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  PathPilot -> GitHub Push" -ForegroundColor Cyan
Write-Host "  Repo: $repoUrl" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location "C:\Users\tejan\Downloads\PathPilot"

# Remove broken .git if it exists
if (Test-Path ".git") {
    Write-Host "Removing old .git folder..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force ".git"
}

Write-Host "1. Initializing git repo..." -ForegroundColor Yellow
git init -b main

Write-Host "2. Setting identity..." -ForegroundColor Yellow
git config user.email "tejanagendrasirigineedi@gmail.com"
git config user.name "Teja Nagendra"

Write-Host "3. Staging all files..." -ForegroundColor Yellow
git add .

Write-Host "4. First commit..." -ForegroundColor Yellow
git commit -m "Initial commit: PathPilot - AI Career Journey & Job Readiness Platform

- 9-module React app: Dashboard, Career Finder, Roadmap, Skills Matrix,
  Gap Report, Resume Analyzer, Resources Library, Quiz Hub, Doc Checklist
- 5 roles: AI/ML, GenAI, Agentic AI, DevSecOps, Software Engineering
- 26 resource categories with 140+ free curated learning links
- 10 quiz categories with 40 questions and explanations
- Dynamic skill gap analysis from student onboarding profile
- GitHub Actions CI/CD + Netlify auto-deploy workflow"

Write-Host "5. Adding remote..." -ForegroundColor Yellow
git remote add origin $repoUrl

Write-Host "6. Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "  DONE! PathPilot is live on GitHub." -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Repo: https://github.com/Tejanagendrasirigineedi11/PathPilot" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next - deploy free on Netlify:" -ForegroundColor Yellow
Write-Host "  1. netlify.com -> Add new site -> Import from Git" -ForegroundColor White
Write-Host "  2. Connect GitHub -> select PathPilot" -ForegroundColor White
Write-Host "  3. Build command:   npm run build" -ForegroundColor White
Write-Host "  4. Publish dir:     build" -ForegroundColor White
Write-Host "  5. Click Deploy -> live in 2 minutes!" -ForegroundColor White
Write-Host ""
