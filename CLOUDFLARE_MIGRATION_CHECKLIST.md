# Cloudflare Migration Quick Checklist

Use this checklist to track your migration progress. Check off items as you complete them.

## 🏁 Pre-Migration

### Domain & Account
- [ ] Check domain availability for "HSAcademy" variants
  - [ ] `hsacademy.com`
  - [ ] `hsacademy.org`
  - [ ] `hsacademy.net`
  - [ ] Alternative options
- [ ] Register chosen domain (Cloudflare Registrar recommended)
- [ ] Create Cloudflare account
- [ ] Verify email address

### Preparation
- [ ] Document current Vercel environment variables
- [ ] Document current Supabase redirect URLs
- [ ] Document current Google OAuth redirect URLs
- [ ] Test local build: `npm run build` (no errors)
- [ ] Backup current deployment configuration

---

## 🚀 Cloudflare Pages Setup

### Repository Connection
- [ ] Go to Cloudflare Dashboard → Pages
- [ ] Click "Create a project"
- [ ] Connect GitHub/GitLab/Bitbucket repository
- [ ] Authorize Cloudflare access
- [ ] Select HSAcademy repository

### Build Configuration
- [ ] Set project name: `hsacademy`
- [ ] Build command: `npm run build`
- [ ] Build output directory: `.next`
- [ ] Set Node version: `18` or `20`

### Environment Variables
- [ ] Add `NEXT_PUBLIC_SUPABASE_URL` (Production)
- [ ] Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Production)
- [ ] Add Preview environment variables (optional)
- [ ] Verify variables are saved

### Initial Deployment
- [ ] Trigger first deployment
- [ ] Wait for build to complete
- [ ] Check for build errors
- [ ] Test on `.pages.dev` subdomain
- [ ] Verify landing page loads

---

## 🌐 Domain Configuration

### DNS Setup
- [ ] Go to Pages → Custom domains
- [ ] Click "Set up a custom domain"
- [ ] Enter domain (e.g., `hsacademy.com`)
- [ ] Add CNAME record:
  - Type: `CNAME`
  - Name: `@` (or `www`)
  - Target: `your-project.pages.dev`
  - Proxy: `Proxied` (orange cloud)
- [ ] Wait for DNS propagation (1-5 minutes)
- [ ] Verify SSL certificate is active (automatic)
- [ ] Test HTTPS: `https://yourdomain.com`

---

## 🔧 Service Configuration Updates

### Supabase Dashboard
- [ ] Log into Supabase Dashboard
- [ ] Go to Authentication → URL Configuration
- [ ] Update Site URL: `https://hsacademy.com` (your domain)
- [ ] Add Redirect URLs:
  - [ ] `https://hsacademy.com/auth-subsystem/google/callback`
  - [ ] `https://www.hsacademy.com/auth-subsystem/google/callback` (if using www)
  - [ ] Keep `http://localhost:3000/auth-subsystem/google/callback` for dev
- [ ] Save changes

### Google Cloud Console
- [ ] Go to Google Cloud Console
- [ ] Navigate to APIs & Services → Credentials
- [ ] Open OAuth 2.0 Client ID
- [ ] Update Authorized redirect URIs:
  - [ ] `https://hsacademy.com/auth-subsystem/google/callback`
  - [ ] `https://www.hsacademy.com/auth-subsystem/google/callback` (if using www)
  - [ ] Keep `http://localhost:3000/auth-subsystem/google/callback` for dev
- [ ] Save changes

### Email Templates (if applicable)
- [ ] Check Supabase email templates
- [ ] Update password reset URLs
- [ ] Update email verification URLs
- [ ] Update any hardcoded domain references

---

## ✅ Testing Checklist

### Basic Functionality
- [ ] Landing page (`/`) loads correctly
- [ ] No console errors
- [ ] HTTPS is working (green lock)
- [ ] Page loads quickly

### Authentication
- [ ] Google OAuth login works
  - [ ] Click "Sign in with Google"
  - [ ] Complete OAuth flow
  - [ ] Redirects correctly after login
  - [ ] Session persists
- [ ] Email authentication works (if used)
  - [ ] Email login form works
  - [ ] Email verification works
  - [ ] Password reset works

### User Flows
- [ ] New student registration flow
  - [ ] Profile creation works
  - [ ] Student ID generation works
- [ ] Returning student login flow
  - [ ] Dashboard loads
  - [ ] Profile information displays
- [ ] Admin login (if applicable)
  - [ ] Admin dashboard loads

### Exam System
- [ ] Exam list displays
- [ ] Exam overview page works
- [ ] Exam instructions page works
- [ ] Exam run page works
  - [ ] Questions load
  - [ ] Answers can be selected
  - [ ] Timer works (if applicable)
- [ ] Exam submission works
- [ ] Exam review page works
- [ ] Exam completion page works
- [ ] Exam retake functionality works

### Database
- [ ] Database queries execute correctly
- [ ] Data loads from Supabase
- [ ] Data saves to Supabase
- [ ] Real-time updates work (if used)

### Error Handling
- [ ] Error pages display correctly
- [ ] 404 page works
- [ ] Error messages are user-friendly

### Cross-Browser Testing
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers

---

## 📊 Post-Deployment

### Verification
- [ ] All routes are accessible
- [ ] No broken links
- [ ] Images load correctly
- [ ] Styles render correctly
- [ ] Mobile responsive design works

### Performance
- [ ] Page load times are acceptable
- [ ] No performance regressions
- [ ] Cloudflare Analytics enabled (optional)

### Monitoring
- [ ] Set up deployment notifications
- [ ] Monitor error rates
- [ ] Check analytics dashboard
- [ ] Document any issues found

---

## 🧹 Cleanup (After 1-2 Weeks)

### Remove Old Configuration
- [ ] Remove old Vercel URL from Google OAuth (after confirming everything works)
- [ ] Archive Vercel deployment documentation
- [ ] Update internal documentation with new URLs

### Documentation Updates
- [ ] Update `README.md` deployment section
- [ ] Update any internal documentation
- [ ] Notify team/users of new URL
- [ ] Update any external links/references

---

## 🎯 Final Sign-Off

- [ ] All functionality tested and working
- [ ] No critical bugs found
- [ ] Performance is acceptable
- [ ] Team notified of migration
- [ ] Documentation updated
- [ ] Migration marked as complete

---

## 📝 Quick Reference

### Important URLs to Update
1. **Supabase Dashboard**: Authentication → URL Configuration
2. **Google Cloud Console**: APIs & Services → Credentials → OAuth 2.0 Client
3. **Cloudflare Pages**: Custom domains, Environment Variables

### Key Commands
```bash
# Test build locally
npm run build

# Development server
npm run dev

# Check for lint errors
npm run lint
```

### Support Links
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Cloudflare Support](https://support.cloudflare.com/)
- [Supabase Docs](https://supabase.com/docs)

---

**Status**: ⬜ Not Started | 🟡 In Progress | ✅ Complete

**Migration Start Date**: ___________

**Migration Completion Date**: ___________

**Domain Registered**: ___________

**Cloudflare Pages URL**: ___________

**Custom Domain URL**: ___________

