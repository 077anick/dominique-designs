#!/bin/bash
# Dominique Designs - Git Setup Script

echo "🚀 Setting up Git for Dominique Designs..."

# Initialize Git repository
git init
echo "✅ Git repository initialized"

# Configure Git (optional - replace with your details)
# git config user.name "Your Name"
# git config user.email "your.email@example.com"

# Add all files
git add .
echo "✅ Files staged"

# Initial commit
git commit -m "Initial commit: Dominique Designs portfolio with Firebase Auth"
echo "✅ Initial commit created"

# Rename branch to main
git branch -M main
echo "✅ Branch renamed to main"

echo ""
echo "📝 Next steps:"
echo "1. Create a repository on GitHub (https://github.com/new)"
echo "2. Run this command with your GitHub URL:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
echo "3. Then push:"
echo "   git push -u origin main"
echo ""
echo "✨ Done!"
