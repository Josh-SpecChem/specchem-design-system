# SpecChem Design System Deployment Script for Windows
# Run this after setting up GitHub authentication

Write-Host "🚀 Starting deployment to GitHub..." -ForegroundColor Green

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

# Build the project
Write-Host "📦 Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed! Please fix errors before deploying." -ForegroundColor Red
    exit 1
}

# Check Git status
Write-Host "📋 Checking Git status..." -ForegroundColor Blue
git status

# Add all changes
Write-Host "📝 Adding changes to Git..." -ForegroundColor Yellow
git add .

# Check if there are staged changes
$stagedChanges = git diff --staged --name-only
if ($stagedChanges) {
    Write-Host "💾 Committing changes..." -ForegroundColor Yellow
    git commit -m "deploy: Update design system for deployment

- Latest build artifacts  
- Updated documentation
- Production-ready configuration"
}

# Push to GitHub
Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Green
git push -u origin master

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully deployed to GitHub!" -ForegroundColor Green
    Write-Host "🌐 Your repository: https://github.com/josh-specchem/specchem-design-system" -ForegroundColor Cyan
    Write-Host "📚 GitHub Pages will be available at: https://josh-specchem.github.io/specchem-design-system/" -ForegroundColor Cyan
} else {
    Write-Host "❌ Push failed. Please check your GitHub authentication." -ForegroundColor Red
    Write-Host "💡 Try using GitHub Desktop or set up a Personal Access Token" -ForegroundColor Yellow
}
