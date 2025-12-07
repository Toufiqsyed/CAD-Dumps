@echo off
REM Push ServiceNow CertyIQ Quiz to GitHub

cd /d "C:\Users\syedt\OneDrive\Desktop\CAD"

REM Configure Git (replace with your actual name and email)
git config --global user.name "Your GitHub Name"
git config --global user.email "your.email@github.com"

REM Initialize Git repository
git init

REM Add all files
git add .

REM Create initial commit
git commit -m "Initial commit: ServiceNow CertyIQ Quiz with 50 questions"

REM Rename branch to main
git branch -M main

REM Add remote (IMPORTANT: Replace YOUR_USERNAME with your GitHub username)
REM git remote add origin https://github.com/YOUR_USERNAME/servicenow-ciq-quiz.git

REM For now, just show instructions
echo.
echo ============================================
echo NEXT STEPS TO UPLOAD TO GITHUB:
echo ============================================
echo.
echo 1. Create a new repository on GitHub.com
echo    - Go to https://github.com/new
echo    - Name it "servicenow-ciq-quiz"
echo    - Keep it PUBLIC
echo    - Click Create repository
echo.
echo 2. Copy the repository URL (looks like):
echo    https://github.com/YOUR_USERNAME/servicenow-ciq-quiz.git
echo.
echo 3. Run this command (replace YOUR_USERNAME):
echo    git remote add origin https://github.com/YOUR_USERNAME/servicenow-ciq-quiz.git
echo.
echo 4. Push your code:
echo    git push -u origin main
echo.
echo 5. Enable GitHub Pages for mobile access:
echo    - Go to your repo Settings ^> Pages
echo    - Select "Deploy from a branch"
echo    - Choose "main" branch and "/root" folder
echo    - Your quiz will be at:
echo    https://YOUR_USERNAME.github.io/servicenow-ciq-quiz/
echo.
echo ============================================
pause
