#!/bin/bash
# Setup and push BugRadar to GitHub
# Usage: ./setup-github.sh [your-github-username]

set -e

if [ -z "$1" ]; then
  echo "Usage: ./setup-github.sh <your-github-username>"
  echo "Example: ./setup-github.sh alexmirici"
  exit 1
fi

GITHUB_USERNAME="$1"
REPO_NAME="bugradar"

echo "🚀 Setting up BugRadar GitHub repository..."
echo "📍 Repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""

# Check if gh is available
if command -v gh &> /dev/null; then
  echo "✓ GitHub CLI detected"
  
  # Create repository
  echo "Creating repository $GITHUB_USERNAME/$REPO_NAME..."
  gh repo create "$REPO_NAME" --public --source=. --remote=origin --push
  
  echo ""
  echo "✅ Repository created and pushed successfully!"
  echo "🔗 View at: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
else
  echo "⚠️  GitHub CLI not found. Please run these commands manually:"
  echo ""
  echo "1. Create a new repository on GitHub:"
  echo "   https://github.com/new"
  echo "   Repository name: $REPO_NAME"
  echo "   Description: Bounty program intelligence platform"
  echo "   Visibility: Public"
  echo "   Do NOT initialize with README, .gitignore, or license"
  echo ""
  echo "2. Then run these commands:"
  echo ""
  echo "   cd \"/Users/jeaders/Desktop/bounty tracker/bugradar\""
  echo "   git remote add origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
  echo "   git branch -M main"
  echo "   git push -u origin main"
  echo ""
  echo "3. Optional: Enable GitHub Pages and Actions in repository settings"
fi
