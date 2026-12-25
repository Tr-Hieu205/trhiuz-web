param(
  [string]$Web3FormsKey = "",
  [string]$ZaloPhone = "",
  [string]$FacebookUsername = "",
  [string]$WhatsAppNumber = "",
  [string]$FallbackEmail = "",
  [string]$RepoName = "trhiuz-web",
  [switch]$Deploy
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$configPath = Join-Path $root "assets\site-config.js"

if ($Web3FormsKey -or $ZaloPhone -or $FacebookUsername -or $WhatsAppNumber -or $FallbackEmail) {
  $current = Get-Content $configPath -Raw
  if ($Web3FormsKey) {
    $current = $current -replace 'web3formsKey:\s*"[^"]*"', "web3formsKey: `"$Web3FormsKey`""
  }
  if ($ZaloPhone) {
    $cleanPhone = $ZaloPhone -replace '\s+', ''
    $current = $current -replace 'zaloUrl:\s*"[^"]*"', "zaloUrl: `"https://zalo.me/$cleanPhone`""
  }
  if ($FacebookUsername) {
    $fbTarget = if ($FacebookUsername -match '^https?://') { $FacebookUsername } else { "https://m.me/$FacebookUsername" }
    $current = $current -replace 'facebookUrl:\s*"[^"]*"', "facebookUrl: `"$fbTarget`""
  }
  if ($WhatsAppNumber) {
    $waClean = $WhatsAppNumber -replace '[^\d]', ''
    if ($waClean.StartsWith("0")) { $waClean = "84" + $waClean.Substring(1) }
    $current = $current -replace 'whatsappUrl:\s*"[^"]*"', "whatsappUrl: `"https://wa.me/$waClean`""
  }
  if ($FallbackEmail) {
    $current = $current -replace 'fallbackEmail:\s*"[^"]*"', "fallbackEmail: `"$FallbackEmail`""
  }
  Set-Content -Path $configPath -Value $current -Encoding UTF8
  Write-Output "Updated assets/site-config.js"
}

if (-not $Deploy) {
  Write-Output "Preview locally with: python -m http.server 8080"
  Write-Output "To deploy to GitHub Pages, re-run with -Deploy"
  exit 0
}

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  throw "GitHub CLI (gh) is required for automatic deployment."
}

Push-Location $root
try {
  if (-not (Test-Path (Join-Path $root ".git"))) {
    git init -b main
  }
  git add -A
  $status = git status --porcelain
  if ($status) {
    git commit -m "Build bilingual portfolio and 6 live demo sites"
  }

  $owner = (gh api user --jq ".login").Trim()
  if ($LASTEXITCODE -ne 0 -or -not $owner) { throw "Failed to query GitHub user." }
  $repoFull = "$owner/$RepoName"

  $prevErr = $ErrorActionPreference
  $ErrorActionPreference = "Continue"
  try {
    & cmd /c "gh repo view $repoFull >nul 2>nul"
    $exists = ($LASTEXITCODE -eq 0)

    if (-not $exists) {
      gh repo create $RepoName --public --source . --remote origin --push
      if ($LASTEXITCODE -ne 0) { throw "gh repo create failed." }
    } else {
      $remotes = git remote
      if (-not ($remotes -contains "origin")) {
        git remote add origin "https://github.com/$repoFull.git"
      }
      git push -u origin main
      if ($LASTEXITCODE -ne 0) { throw "git push failed." }
    }

    $pagesBody = @{
      source = @{
        branch = "main"
        path   = "/"
      }
    } | ConvertTo-Json -Compress

    & cmd /c "gh api -X GET repos/$repoFull/pages >nul 2>nul"
    $pagesEnabled = ($LASTEXITCODE -eq 0)
    if (-not $pagesEnabled) {
      $pagesBody | gh api -X POST "repos/$repoFull/pages" --input - | Out-Null
    } else {
      $pagesBody | gh api -X PUT "repos/$repoFull/pages" --input - | Out-Null
    }
    if ($LASTEXITCODE -ne 0) { throw "Enabling GitHub Pages failed." }
  } finally {
    $ErrorActionPreference = $prevErr
  }

  Write-Output "DEPLOYED: https://$($owner.ToLower()).github.io/$RepoName/"
  Write-Output "EN_URL:   https://$($owner.ToLower()).github.io/$RepoName/en/"
} finally {
  Pop-Location
}
