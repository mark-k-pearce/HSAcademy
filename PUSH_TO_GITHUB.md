# Push to GitHub - Instructions

## Current Status
- ✅ Local repository initialized
- ✅ All files committed (103 files)
- ✅ Remote added: `git@github.com:mark-k-pearce/online-math-exam.git`
- ⏳ Need to push (authentication required)

## Option 1: Use GitHub CLI (Easiest)

If you have GitHub CLI installed:

```bash
cd /Users/mark.k.pearce/Projects/HSAcademy
gh auth login
git push -u origin main --force
```

## Option 2: Use Personal Access Token (HTTPS)

1. **Switch back to HTTPS:**
   ```bash
   cd /Users/mark.k.pearce/Projects/HSAcademy
   git remote set-url origin https://github.com/mark-k-pearce/online-math-exam.git
   ```

2. **Push with token:**
   ```bash
   git push -u origin main --force
   ```
   
   When prompted:
   - Username: `mark-k-pearce`
   - Password: Use a Personal Access Token (not your GitHub password)
   
   Create token at: https://github.com/settings/tokens
   - Select scope: `repo` (full control)

## Option 3: Configure SSH Keys

If you prefer SSH:

1. **Check if SSH key exists:**
   ```bash
   ls -la ~/.ssh/id_rsa.pub
   ```

2. **If no key, generate one:**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

3. **Add to GitHub:**
   ```bash
   cat ~/.ssh/id_rsa.pub
   ```
   Copy the output and add it at: https://github.com/settings/keys

4. **Test connection:**
   ```bash
   ssh -T git@github.com
   ```

5. **Push:**
   ```bash
   cd /Users/mark.k.pearce/Projects/HSAcademy
   git push -u origin main --force
   ```

## Option 4: Manual Push via GitHub Desktop or VS Code

You can also use:
- GitHub Desktop application
- VS Code's Git integration
- Any Git GUI tool

Just open this repository and push the `main` branch with force.

---

## Important Notes

⚠️ **Force Push Warning**: The `--force` flag will completely replace everything in the `online-math-exam` repository with the new HSAcademy code. This is intentional per your request to "delete everything and start fresh".

The existing repository has a `master` branch. After pushing, the repository will have:
- New `main` branch with all HSAcademy code
- Old `master` branch (you can delete it later in GitHub UI if desired)

---

## Quick Command Summary

**To push everything and replace the repository:**

```bash
cd /Users/mark.k.pearce/Projects/HSAcademy

# If using HTTPS (you'll be prompted for credentials):
git remote set-url origin https://github.com/mark-k-pearce/online-math-exam.git
git push -u origin main --force

# If using SSH (after setting up keys):
git remote set-url origin git@github.com:mark-k-pearce/online-math-exam.git
git push -u origin main --force
```

---

**After pushing successfully, the repository at https://github.com/mark-k-pearce/online-math-exam will contain all the HSAcademy code!**

