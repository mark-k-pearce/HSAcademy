# Complete GitHub Setup Guide for Mac

## Step 1: Configure Git Identity

First, let's set up your Git user information:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 2: Choose Authentication Method

You have two options for authenticating with GitHub:

### Option A: Personal Access Token (HTTPS) - Recommended for Beginners

**Pros:**
- Easy to set up
- No SSH key management
- Works immediately

**Steps:**
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "HSAcademy Mac"
4. Select scopes:
   - ✅ `repo` (Full control of private repositories)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)
7. Use this token as your password when pushing

### Option B: SSH Keys - More Secure, Better Long-term

**Pros:**
- More secure
- No need to enter password/token each time
- Standard for developers

**Steps:**
1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "your.email@example.com"
   ```
   - Press Enter to accept default location
   - Enter a passphrase (optional but recommended)

2. Add SSH key to ssh-agent:
   ```bash
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```

3. Copy your public key:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   Copy the entire output

4. Add to GitHub:
   - Go to: https://github.com/settings/keys
   - Click "New SSH key"
   - Title: "Mac - HSAcademy"
   - Key: Paste your public key
   - Click "Add SSH key"

5. Test connection:
   ```bash
   ssh -T git@github.com
   ```
   You should see: "Hi mark-k-pearce! You've successfully authenticated..."

## Step 3: Create New GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `HSAcademy` (or your preferred name)
3. Description: "Head Start Academy - Online Math Exam System"
4. Visibility: Choose Public or Private
5. **IMPORTANT**: Do NOT initialize with:
   - ❌ README
   - ❌ .gitignore
   - ❌ License
6. Click "Create repository"

## Step 4: Connect and Push Your Code

After creating the repository, GitHub will show you commands. Use these:

### If Using HTTPS (Personal Access Token):

```bash
cd /Users/mark.k.pearce/Projects/HSAcademy

# Remove old remote if exists
git remote remove origin 2>/dev/null || true

# Add new remote (replace YOUR_REPO_NAME with actual repo name)
git remote add origin https://github.com/mark-k-pearce/YOUR_REPO_NAME.git

# Push code
git push -u origin main
```

When prompted:
- Username: `mark-k-pearce`
- Password: Paste your Personal Access Token (not your GitHub password)

### If Using SSH:

```bash
cd /Users/mark.k.pearce/Projects/HSAcademy

# Remove old remote if exists
git remote remove origin 2>/dev/null || true

# Add new remote (replace YOUR_REPO_NAME with actual repo name)
git remote add origin git@github.com:mark-k-pearce/YOUR_REPO_NAME.git

# Push code
git push -u origin main
```

## Quick Setup Script

I can help you run these commands step by step. Let me know which authentication method you prefer!

---

## Troubleshooting

### "Permission denied" error with SSH
- Make sure you've added the SSH key to GitHub
- Test with: `ssh -T git@github.com`

### "Authentication failed" with HTTPS
- Make sure you're using Personal Access Token, not password
- Check token has `repo` scope
- Token might have expired (create new one)

### "Repository not found"
- Make sure repository name matches exactly
- Check you have access to the repository
- Verify your GitHub username is correct

---

**Next: Let me know which authentication method you'd like to use, and I'll help you set it up!**

