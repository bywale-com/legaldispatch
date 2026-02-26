# GPG Setup Script for LegalDispatch
# Run this in PowerShell (may need Administrator privileges)

Write-Host "Setting up GPG signing for LegalDispatch..." -ForegroundColor Cyan

# Step 1: Check if GPG is installed
Write-Host "`n[1/5] Checking for GPG installation..." -ForegroundColor Yellow
$gpgPath = Get-Command gpg -ErrorAction SilentlyContinue

if (-not $gpgPath) {
    Write-Host "GPG not found. Please install Gpg4win:" -ForegroundColor Red
    Write-Host "1. Download from: https://www.gpg4win.org/" -ForegroundColor White
    Write-Host "2. Run the installer" -ForegroundColor White
    Write-Host "3. Restart PowerShell" -ForegroundColor White
    Write-Host "4. Run this script again" -ForegroundColor White
    exit 1
}

Write-Host "GPG found at: $($gpgPath.Source)" -ForegroundColor Green

# Step 2: Check for existing keys
Write-Host "`n[2/5] Checking for existing GPG keys..." -ForegroundColor Yellow
$existingKeys = gpg --list-secret-keys --keyid-format LONG 2>&1

if ($existingKeys -match "wale@marblespaces.com") {
    Write-Host "Found existing key for wale@marblespaces.com" -ForegroundColor Green
    $keyId = ($existingKeys | Select-String -Pattern "rsa\d+/(\w+)" | Select-Object -First 1).Matches.Groups[1].Value
    Write-Host "Key ID: $keyId" -ForegroundColor Cyan
} else {
    Write-Host "No key found for wale@marblespaces.com" -ForegroundColor Yellow
    Write-Host "`nTo generate a new key, run:" -ForegroundColor White
    Write-Host "  gpg --full-generate-key" -ForegroundColor Cyan
    Write-Host "`nWhen prompted:" -ForegroundColor White
    Write-Host "  - Kind: (1) RSA and RSA" -ForegroundColor Gray
    Write-Host "  - Key size: 4096" -ForegroundColor Gray
    Write-Host "  - Expiration: 1y (or your preference)" -ForegroundColor Gray
    Write-Host "  - Real name: Wale Omotayo" -ForegroundColor Gray
    Write-Host "  - Email: wale@marblespaces.com" -ForegroundColor Gray
    Write-Host "  - Passphrase: (create a strong passphrase)" -ForegroundColor Gray
    exit 1
}

# Step 3: Configure Git
Write-Host "`n[3/5] Configuring Git..." -ForegroundColor Yellow
git config --global user.name "Wale Omotayo"
git config --global user.email "wale@marblespaces.com"
git config --global user.signingkey $keyId
git config --global commit.gpgsign true

Write-Host "Git configured successfully!" -ForegroundColor Green
Write-Host "  Name: Wale Omotayo" -ForegroundColor Gray
Write-Host "  Email: wale@marblespaces.com" -ForegroundColor Gray
Write-Host "  Signing Key: $keyId" -ForegroundColor Gray
Write-Host "  Auto-sign commits: Enabled" -ForegroundColor Gray

# Step 4: Export public key for GitHub
Write-Host "`n[4/5] Exporting public key..." -ForegroundColor Yellow
$publicKey = gpg --armor --export $keyId
Write-Host "Public key exported. Copy the key below and add it to GitHub:" -ForegroundColor Cyan
Write-Host "`n$publicKey" -ForegroundColor White
Write-Host "`nTo add to GitHub:" -ForegroundColor Yellow
Write-Host "1. Go to: https://github.com/settings/gpg/new" -ForegroundColor White
Write-Host "2. Paste the key above" -ForegroundColor White
Write-Host "3. Click 'Add GPG key'" -ForegroundColor White

# Step 5: Test signing
Write-Host "`n[5/5] Testing GPG signing..." -ForegroundColor Yellow
Write-Host "Creating a test commit..." -ForegroundColor Gray
cd "C:\Users\Admin\Documents\Wale Omotayo\Companies\LegalDispatch"
git commit --allow-empty -m "test: GPG signing verification" 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "Test commit created successfully!" -ForegroundColor Green
    Write-Host "`nTo verify, run: git log --show-signature" -ForegroundColor Cyan
} else {
    Write-Host "Test commit failed. Check your GPG setup." -ForegroundColor Red
}

Write-Host "`nSetup complete!" -ForegroundColor Green

