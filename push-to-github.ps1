# Run this from PowerShell in the project root (C:\...\sai-galaxy-main\sai-galaxy-main)
# It will initialize git (if needed), set the remote, commit all changes and push to your GitHub repo.
# Before running: make sure Git is installed (git --version) and you have credentials ready (PAT for HTTPS or SSH key configured).

param(
    [string]$RemoteUrl = "https://github.com/Sai79888/sai-portfolio.git",
    [switch]$Force
)

Write-Output "Current folder: $(Get-Location)"

# Verify git
try {
    git --version | Out-Null
} catch {
    Write-Error "Git is not installed or not in PATH. Install Git: https://git-scm.com/download/win"
    exit 1
}

# Stop node dev server (best-effort)
Get-Process node -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue }

if (-not (Test-Path .git)) {
    Write-Output "Initializing git repository..."
    git init
}

# create .gitignore if missing
if (-not (Test-Path .gitignore)) {
    @"
node_modules/
dist/
.vscode/
.env
.DS_Store
package-lock.json
"@ | Out-File -Encoding utf8 .gitignore
    git add .gitignore
}

Write-Output "Setting remote to $RemoteUrl"
try {
    git remote add origin $RemoteUrl 2>$null
    if ($LASTEXITCODE -ne 0) {
        git remote set-url origin $RemoteUrl
    }
} catch {
    Write-Warning "Could not set remote automatically. You can run: git remote set-url origin $RemoteUrl"
}

Write-Output "Staging changes..."
git add --all

Write-Output "Committing..."
$commit = git commit -m "Deploy: initial site" 2>&1 | Out-String
if ($commit -match "nothing to commit") {
    Write-Output "No changes to commit"
} else {
    Write-Output $commit
}

Write-Output "Checking out/creating main branch..."
git branch -M main

Write-Output "Pushing to origin/main..."
if ($Force) {
    git push -u origin main --force
} else {
    git push -u origin main
}

Write-Output "Done. If push failed, re-run this script and paste the terminal output here so I can help."