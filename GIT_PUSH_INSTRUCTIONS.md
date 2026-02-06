# Git Push Instructions for AI Agent - PRIVATE REPOSITORY

## CONTEXT
You are tasked with pushing the UNSEAF website source code to a **PRIVATE git repository**. This will include ALL files: source code, node_modules, build files, and any environment files.

**IMPORTANT:** This is a private repository - commit EVERYTHING, no exclusions.

---

## PROJECT LOCATION
```
C:\Users\BEST\Downloads\unseaf master website\
```

---

## PRE-FLIGHT CHECKLIST

### 1. Verify Git is Initialized
```bash
cd "C:\Users\BEST\Downloads\unseaf master website"
git status
```

**Expected Output:** Should show git repository status (not "not a git repository")

### 2. Check Existing Remote
```bash
git remote -v
```

**If no remote exists:** You'll need the repository URL from the user.

---

## STEP-BY-STEP GIT PUSH PROCESS

### STEP 1: Stage ALL Files (Including node_modules)
```bash
cd "C:\Users\BEST\Downloads\unseaf master website"
git add .
```

**This will include:**
- ✅ Source code (src/)
- ✅ Dependencies (node_modules/) - approximately 30,000+ files
- ✅ Build files (dist/)
- ✅ Environment files (.env if present)
- ✅ All configuration files
- ✅ Everything in the directory

### STEP 2: Verify What Will Be Committed
```bash
git status
```

**Expected:** Should show thousands of files staged (this is normal!)

### STEP 3: Create Commit
```bash
git commit -m "Complete UNSEAF website with all dependencies

- Full React + Vite + TailwindCSS source code
- All node_modules included for complete portability
- Updated leadership team (6 members)
- Fixed styling and image positioning
- All assets and configurations included

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

**Note:** This commit will be large (300-500MB) due to node_modules. This is expected for a complete package.

### STEP 4: Set Up Remote (if not already set)

**Ask the user for their repository URL first!**

```bash
# If remote doesn't exist:
git remote add origin <REPOSITORY_URL>

# If remote exists but wrong URL:
git remote set-url origin <REPOSITORY_URL>
```

**Common private repository URL formats:**
- GitHub Private: `https://github.com/username/repository.git`
- GitHub SSH: `git@github.com:username/repository.git`
- GitLab Private: `https://gitlab.com/username/repository.git`
- Bitbucket Private: `https://bitbucket.org/username/repository.git`
- Self-hosted: `https://git.yourdomain.com/repository.git`

### STEP 5: Check Current Branch
```bash
git branch
```

**Expected:** Should show `* main` or `* master`

**If on wrong branch:**
```bash
git checkout main
# or
git checkout master
```

### STEP 6: Pull Latest Changes (if remote exists)
```bash
git pull origin main --rebase
```

**If conflicts occur:** Ask user how to resolve.

### STEP 7: Push to Remote (This Will Take Time!)
```bash
git push -u origin main
```

**⚠️ IMPORTANT:** This push will take several minutes due to the large size (node_modules). Be patient and let it complete.

**Alternative if using master branch:**
```bash
git push -u origin master
```

**If push is rejected due to large files:**
- May need to increase git buffer size:
```bash
git config http.postBuffer 524288000
git push -u origin main
```

---

## TROUBLESHOOTING SCENARIOS

### Scenario A: "Repository not found"
**Cause:** Wrong URL or no access permissions
**Solution:** Verify URL with user, ensure they have push access

### Scenario B: "Failed to push some refs"
**Cause:** Remote has changes that local doesn't have
**Solution:** Pull first with `git pull origin main --rebase`, then push

### Scenario C: "Authentication failed"
**Cause:** Need credentials or SSH key
**Solution:** Ask user to:
- Set up GitHub CLI: `gh auth login`
- Or provide personal access token
- Or set up SSH keys

### Scenario D: "Pack exceeds maximum allowed size"
**Cause:** Repository is too large for default settings
**Solution:**
```bash
git config http.postBuffer 524288000
git config pack.windowMemory "100m"
git config pack.packSizeLimit "100m"
git push -u origin main
```

### Scenario E: Push takes forever
**Cause:** Uploading 300MB+ of node_modules
**Solution:** This is normal! Let it run. Initial push may take 10-30 minutes depending on internet speed.

---

## POST-PUSH VERIFICATION

### 1. Verify Push Succeeded
```bash
git log --oneline -5
```

Should show your recent commit at the top.

### 2. Check Remote Repository
The repository should now contain:
- ✅ All source files (src/)
- ✅ All dependencies (node_modules/)
- ✅ All public assets (public/)
- ✅ All configuration files
- ✅ package.json, vite.config.js, etc.

### 3. Test Clone (Optional)
To verify completeness, you can clone to a different location:
```bash
git clone <REPOSITORY_URL> test-clone
cd test-clone
npm run dev
```

Should work immediately without running `npm install`!

---

## KEY DIFFERENCES FROM STANDARD GIT WORKFLOW

**This is a COMPLETE PACKAGE repository:**

✅ **Includes node_modules** - Repository is self-contained
✅ **Includes build files** - Dist folder included
✅ **Includes all configs** - No files excluded
✅ **No .gitignore** - Everything is committed

**Benefits:**
- 🚀 Clone and run immediately, no `npm install` needed
- 📦 Complete snapshot of working state
- 🔒 Private repo keeps everything secure
- 💾 Full backup of entire project

**Tradeoffs:**
- 📊 Large repository size (300-500MB)
- ⏱️ Slower initial push/clone
- 💾 More storage used

---

## REQUIRED INFORMATION FROM USER

Before starting, ask the user:

1. **Repository URL:** Where should this be pushed?
2. **Branch name:** main or master?
3. **Authentication method:** GitHub CLI, SSH, or HTTPS with token?
4. **First push or update:** Is this a new repo or updating existing?

---

## EXAMPLE FULL WORKFLOW

```bash
# Navigate to project
cd "C:\Users\BEST\Downloads\unseaf master website"

# Check status
git status

# Stage EVERYTHING
git add .

# Verify (should show many files)
git status

# Commit with descriptive message
git commit -m "Complete UNSEAF website package with all dependencies

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

# Add remote (if needed)
git remote add origin <REPOSITORY_URL>

# Configure for large push
git config http.postBuffer 524288000

# Push (be patient!)
git push -u origin main
```

---

## SUCCESS CRITERIA

✅ All files pushed to remote (including node_modules)
✅ User can clone repo and run immediately without `npm install`
✅ Repository size is 300-500MB (expected)
✅ Commit message is clear and descriptive
✅ Push completed without errors

---

## NOTES FOR AI AGENT

### This is a COMPLETE PACKAGE approach:
- Do NOT skip any files
- Do NOT worry about large size
- Do NOT create .gitignore
- Do commit everything in the directory

### Expected Behavior:
- Commit will contain 30,000+ files
- Push will take 10-30 minutes
- Repository will be 300-500MB
- This is all NORMAL and EXPECTED

### DO:
- ✅ Commit everything
- ✅ Be patient during large push
- ✅ Verify push completed successfully
- ✅ Confirm repository is accessible

### DO NOT:
- ❌ Skip files or create .gitignore
- ❌ Cancel push if it seems slow
- ❌ Worry about repository size
- ❌ Question committing node_modules

---

Generated: 2026-02-06
Project: UNSEAF Website (unseaf.org)
Location: C:\Users\BEST\Downloads\unseaf master website\
Type: PRIVATE REPOSITORY - Complete Package
