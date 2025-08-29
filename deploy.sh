#!/bin/bash

# SpecChem Design System Deployment Script
# Run this after setting up GitHub authentication

echo "🚀 Starting deployment to GitHub..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Please fix errors before deploying."
    exit 1
fi

# Check Git status
echo "📋 Checking Git status..."
git status

# Add all changes
echo "📝 Adding changes to Git..."
git add .

# Commit if there are changes
if ! git diff --staged --quiet; then
    echo "💾 Committing changes..."
    git commit -m "deploy: Update design system for deployment

    - Latest build artifacts
    - Updated documentation
    - Production-ready configuration"
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push -u origin master

if [ $? -eq 0 ]; then
    echo "✅ Successfully deployed to GitHub!"
    echo "🌐 Your repository: https://github.com/josh-specchem/specchem-design-system"
    echo "📚 GitHub Pages will be available at: https://josh-specchem.github.io/specchem-design-system/"
else
    echo "❌ Push failed. Please check your GitHub authentication."
    echo "💡 Try using GitHub Desktop or set up a Personal Access Token"
fi
