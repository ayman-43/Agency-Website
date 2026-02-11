@echo off
git add .
git commit -m "feat: Initial commit"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/ayman-43/Agency-Website.git
git push -u origin main
