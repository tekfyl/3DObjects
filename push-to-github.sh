#!/bin/bash

# Git push script for 3DObjects repository

echo "Setting up git credentials..."
git config --global user.name "tekfyl"
git config --global user.email "your-email@example.com"  # Replace with your email

echo "Current git remote:"
git remote -v

echo "\nTo push your code to GitHub, you have several options:"
echo "\n1. Using GitHub Personal Access Token:"
echo "   git remote set-url origin https://tekfyl:<YOUR_TOKEN>@github.com/tekfyl/3DObjects.git"
echo "   git push -u origin main"

echo "\n2. Using GitHub CLI (if installed):"
echo "   gh auth login"
echo "   git push -u origin main"

echo "\n3. Using SSH (if SSH keys are set up):"
echo "   git remote set-url origin git@github.com:tekfyl/3DObjects.git"
echo "   git push -u origin main"

echo "\n4. Manual push with credentials:"
echo "   git push -u origin main"
echo "   Username: tekfyl"
echo "   Password: <your-personal-access-token>"

echo "\nYour repository is ready to push. The code has been committed locally."
echo "Repository URL: https://github.com/tekfyl/3DObjects"
