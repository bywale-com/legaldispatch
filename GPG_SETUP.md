# GPG Signing Setup Guide

This guide will help you set up GPG commit signing for this repository.

## Step 1: Install GPG

### Option A: Install Gpg4win (Recommended for Windows)
1. Download Gpg4win from: https://www.gpg4win.org/
2. Run the installer and follow the setup wizard
3. Restart your terminal/PowerShell after installation

### Option B: Use Git for Windows (if already installed)
Git for Windows includes GPG. Check if it's available:
```powershell
"C:\Program Files\Git\usr\bin\gpg.exe" --version
```

## Step 2: Generate a GPG Key

After installing GPG, run:
```powershell
gpg --full-generate-key
```

Follow the prompts:
1. **Kind of key**: Choose `(1) RSA and RSA` (default)
2. **Key size**: `4096` (recommended)
3. **Expiration**: Choose your preference (e.g., `1y` for 1 year, or `0` for no expiration)
4. **Real name**: `Wale Omotayo`
5. **Email address**: `wale@marblespaces.com` (or your GitHub email)
6. **Comment**: (optional, press Enter to skip)
7. **Passphrase**: Create a strong passphrase (you'll need this when signing commits)

## Step 3: List Your GPG Key

Get your key ID:
```powershell
gpg --list-secret-keys --keyid-format LONG
```

Look for a line like:
```
sec   rsa4096/ABC123DEF4567890 2024-01-01 [SC]
```

The part after `rsa4096/` is your **Key ID** (e.g., `ABC123DEF4567890`)

## Step 4: Configure Git to Use GPG

Replace `YOUR_KEY_ID` with your actual key ID:
```powershell
git config --global user.signingkey YOUR_KEY_ID
git config --global commit.gpgsign true
```

## Step 5: Add GPG Key to GitHub

1. Export your public key:
```powershell
gpg --armor --export YOUR_KEY_ID
```

2. Copy the entire output (including `-----BEGIN PGP PUBLIC KEY BLOCK-----` and `-----END PGP PUBLIC KEY BLOCK-----`)

3. Go to GitHub → Settings → SSH and GPG keys → New GPG key
4. Paste your public key and save

## Step 6: Test GPG Signing

Create a test commit:
```powershell
git commit --allow-empty -m "test: GPG signing"
```

If it works, you'll see `[main abc1234] test: GPG signing` with a "Verified" badge on GitHub.

## Troubleshooting

### GPG not found after installation
- Restart your terminal/PowerShell
- Add GPG to PATH if needed
- Try the full path: `"C:\Program Files (x86)\GnuPG\bin\gpg.exe"`

### Git asks for passphrase every time
- Consider using a credential manager or GPG agent
- Or use `git config --global credential.helper wincred` (Windows)

### Commits not showing as verified
- Ensure your GitHub email matches the GPG key email
- Verify the key is added to GitHub
- Check: `git log --show-signature`

