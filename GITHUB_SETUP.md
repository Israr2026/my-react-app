# GitHub Setup Guide for MediTriage AI

## Step 1: Install Git (Xcode Command Line Tools)

Since Git is not currently installed, you'll need to install it first:

1. **Option A: Automatic Installation (Recommended)**
   - Open Terminal
   - Run: `xcode-select --install`
   - Follow the prompts to install Xcode Command Line Tools
   - This will install Git automatically

2. **Option B: Install via Homebrew** (if you have it)
   ```bash
   brew install git
   ```

After installation, verify:
```bash
git --version
```

## Step 2: Configure Git (Global Settings)

Once Git is installed, configure your identity:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Verify configuration:
```bash
git config --global --list
```

## Step 3: Set Up GitHub Authentication

### Option A: GitHub Authentication via Cursor IDE (Easiest)

1. **In Cursor IDE:**
   - Click on the Source Control icon in the sidebar (or press `Cmd+Shift+G`)
   - Click "Sign in with GitHub" or "Connect to GitHub"
   - Follow the browser authentication flow
   - Cursor will handle token management automatically

2. **Alternative: Command Palette**
   - Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
   - Type "GitHub: Sign in"
   - Follow the prompts

### Option B: Personal Access Token (PAT)

1. **Create a Personal Access Token on GitHub:**
   - Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Name it (e.g., "Cursor IDE Access")
   - Select scopes: `repo`, `workflow`, `write:packages`, `read:packages`
   - Click "Generate token"
   - **Copy the token immediately** (you won't see it again!)

2. **Use the token:**
   - When Git prompts for a password, use the token instead
   - Or configure Git credential helper to store it

### Option C: SSH Keys (Most Secure)

1. **Generate SSH Key:**
   ```bash
   ssh-keygen -t ed25519 -C "your.email@example.com"
   # Press Enter to accept default location
   # Optionally set a passphrase
   ```

2. **Copy Public Key:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   # Copy the output
   ```

3. **Add to GitHub:**
   - Go to GitHub.com → Settings → SSH and GPG keys
   - Click "New SSH key"
   - Paste your public key
   - Save

4. **Test Connection:**
   ```bash
   ssh -T git@github.com
   ```

## Step 4: Initialize Git Repository

After Git is installed and configured, initialize this project:

```bash
cd /Users/akanksh/Desktop/Medi
git init
git add .
git commit -m "Initial commit: MediTriage AI application"
```

## Step 5: Connect to GitHub Repository

### If creating a new repository:

1. **Create repository on GitHub:**
   - Go to GitHub.com
   - Click "+" → "New repository"
   - Name it (e.g., "meditriage-ai")
   - Don't initialize with README (we already have files)
   - Click "Create repository"

2. **Connect local repository:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/meditriage-ai.git
   git branch -M main
   git push -u origin main
   ```

### If using existing repository:

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

## Step 6: Test the Connection

Test that everything works:

```bash
git status
git log
git remote -v
```

## Troubleshooting

### "Permission denied" errors:
- Make sure you're using the correct authentication method
- For HTTPS: Use Personal Access Token instead of password
- For SSH: Ensure SSH key is added to GitHub

### Credential issues:
- macOS: Git uses Keychain to store credentials
- Clear stored credentials: `git credential-osxkeychain erase`
- Re-enter credentials when prompted

### Cursor IDE GitHub integration:
- Ensure Cursor has permission to access GitHub
- Check Cursor Settings → GitHub integration
- Sign out and sign back in if issues persist

## Next Steps

Once connected:
1. Create a `.gitignore` file (if not already present)
2. Make regular commits
3. Push changes to GitHub
4. Set up branch protection rules on GitHub (optional)
5. Enable GitHub Actions for CI/CD (optional)

