# Cloudflare Migration Plan for HSAcademy

## 📋 Executive Summary

This document outlines the complete migration plan for moving HSAcademy from Vercel to Cloudflare Pages, including domain registration considerations and all required configuration changes.

**Current Setup:**
- **Framework**: Next.js 16.0.3 (App Router)
- **Hosting**: Vercel (https://online-math-exam.vercel.app)
- **Database/Auth**: Supabase (external service - no migration needed)
- **Styling**: Tailwind CSS 4
- **Authentication**: Google OAuth with PKCE flow

**Target Setup:**
- **Hosting**: Cloudflare Pages
- **Domain**: HSAcademy (to be registered)
- **Database/Auth**: Supabase (unchanged)
- **CDN/DNS**: Cloudflare

---

## 🎯 Phase 1: Pre-Migration Planning

### 1.1 Domain Registration Strategy

#### Domain Options to Consider:
- `hsacademy.com` (primary recommendation)
- `hsacademy.org`
- `hsacademy.net`
- `hs-academy.com`
- Alternative: Use a subdomain like `hsacademy.xyz` if preferred domains unavailable

#### Domain Registration Checklist:
- [ ] Check domain availability on Cloudflare Registrar or other registrar
- [ ] Register domain (Cloudflare Registrar recommended for easier integration)
- [ ] If using external registrar, transfer DNS management to Cloudflare
- [ ] Note domain registration cost and renewal fees

#### Benefits of Cloudflare Registrar:
- Cost transparency (at-cost pricing)
- Free WHOIS privacy
- Easy DNS integration
- No markup on domain prices

### 1.2 Account Setup

- [ ] Create Cloudflare account (if not already created)
- [ ] Verify email address
- [ ] Complete account setup
- [ ] Note: Free tier is sufficient for initial migration

### 1.3 Current Application Audit

✅ **Application Type**: Next.js 16.0.3 with App Router
✅ **Architecture**: Fully client-side (no API routes found)
✅ **External Dependencies**: 
  - Supabase (database & auth)
  - Google OAuth
✅ **Build Requirements**: Standard Next.js build
✅ **Environment Variables**: 
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 🚀 Phase 2: Cloudflare Pages Setup

### 2.1 Connect Repository

- [ ] Go to Cloudflare Dashboard → Pages
- [ ] Click "Create a project"
- [ ] Connect GitHub/GitLab/Bitbucket repository
- [ ] Authorize Cloudflare access to repository
- [ ] Select the HSAcademy repository

### 2.2 Build Configuration

**Project Name**: `hsacademy` (or `hs-academy`)

**Build Settings**:
```
Build command: npm run build
Build output directory: .next
Root directory: / (or leave blank)
```

**Environment Variables to Add**:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NODE_VERSION=18 (or 20)
```

### 2.3 Next.js Configuration for Cloudflare Pages

⚠️ **Important**: Cloudflare Pages uses a static export model for Next.js. You may need to configure Next.js for static export.

**Action Items**:
- [ ] Review if `next.config.mjs` needs static export configuration
- [ ] Check if any dynamic routes need special handling
- [ ] Test build locally with `npm run build`

**Current `next.config.mjs`** (minimal - may need updates):
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
};

export default nextConfig;
```

**Potential Required Changes**:
- If using Server Components, may need to ensure compatibility
- Verify all pages are client-side components (marked with `'use client'`)
- Test dynamic routes work correctly

---

## 🔧 Phase 3: Configuration Updates

### 3.1 Environment Variables

**Cloudflare Pages Environment Variables Setup**:
- [ ] Navigate to Pages → Your Project → Settings → Environment Variables
- [ ] Add `NEXT_PUBLIC_SUPABASE_URL` (Production)
- [ ] Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Production)
- [ ] Optionally add Preview environment variables for staging

**Note**: Use the same Supabase credentials from your current Vercel deployment.

### 3.2 Domain Configuration

#### Option A: Using Custom Domain (Recommended)

1. **Domain Setup in Cloudflare Pages**:
   - [ ] Go to Pages → Your Project → Custom domains
   - [ ] Click "Set up a custom domain"
   - [ ] Enter your domain (e.g., `hsacademy.com`)
   - [ ] Follow DNS configuration instructions

2. **DNS Configuration**:
   - [ ] Add CNAME record in Cloudflare DNS:
     ```
     Type: CNAME
     Name: @ (or www)
     Target: your-project.pages.dev
     Proxy: Proxied (orange cloud)
     ```
   - [ ] Wait for DNS propagation (usually 1-5 minutes)
   - [ ] Verify SSL certificate is issued (automatic with Cloudflare)

3. **Subdomain Options**:
   - [ ] Consider `www.hsacademy.com` redirect
   - [ ] Configure redirect rules if needed

#### Option B: Using Cloudflare Pages Subdomain (Temporary)

- [ ] Use default `your-project.pages.dev` domain for testing
- [ ] This allows testing before domain setup is complete

### 3.3 Supabase Configuration Updates

**Update Redirect URLs in Supabase Dashboard**:
- [ ] Log into Supabase Dashboard
- [ ] Go to Authentication → URL Configuration
- [ ] Update Site URL to: `https://hsacademy.com` (or your chosen domain)
- [ ] Add Redirect URLs:
  - `https://hsacademy.com/auth-subsystem/google/callback`
  - `https://www.hsacademy.com/auth-subsystem/google/callback` (if using www)
  - Keep localhost URLs for development

**Update Redirect URLs in Google Cloud Console**:
- [ ] Go to Google Cloud Console
- [ ] Navigate to APIs & Services → Credentials
- [ ] Find your OAuth 2.0 Client ID
- [ ] Update Authorized redirect URIs:
  - `https://hsacademy.com/auth-subsystem/google/callback`
  - `https://www.hsacademy.com/auth-subsystem/google/callback` (if using www)
  - Keep existing localhost URL for development
  - Remove old Vercel URL after migration is complete

**Update Email Redirect URLs** (if using email auth):
- [ ] Check Supabase email templates
- [ ] Update any hardcoded URLs in email templates
- [ ] Update password reset URLs
- [ ] Update email verification URLs

### 3.4 Code Updates (If Needed)

#### Review Redirect URL Configuration

**Files to Check**:
- `src/app/auth-subsystem/google/login/page.js` - Uses dynamic origin (✅ should work)
- `src/app/auth-subsystem/returning-student/page.js` - Uses dynamic origin (✅ should work)

**Current Implementation**: The code uses `window.location.origin` which is dynamic, so it should work automatically with the new domain. However, verify:
- [ ] Test OAuth flow on new domain
- [ ] Test email authentication on new domain
- [ ] Verify callback URLs work correctly

---

## 🔄 Phase 4: Migration Execution

### 4.1 Pre-Migration Checklist

- [ ] Back up current Vercel deployment (take screenshots of config)
- [ ] Document current environment variables
- [ ] Note current Supabase redirect URLs
- [ ] Note current Google OAuth redirect URLs
- [ ] Test local build: `npm run build`
- [ ] Verify no build errors or warnings

### 4.2 Deployment Steps

1. **Initial Deployment**:
   - [ ] Deploy to Cloudflare Pages using Pages subdomain
   - [ ] Verify build succeeds
   - [ ] Test basic functionality (landing page loads)
   - [ ] Check console for errors

2. **Domain Setup**:
   - [ ] Add custom domain to Cloudflare Pages
   - [ ] Configure DNS records
   - [ ] Wait for SSL certificate (automatic)
   - [ ] Verify HTTPS is working

3. **Configuration Updates**:
   - [ ] Update Supabase redirect URLs (as per 3.3)
   - [ ] Update Google OAuth redirect URLs (as per 3.3)
   - [ ] Test authentication flow end-to-end
   - [ ] Verify database connections work

4. **Testing Checklist**:
   - [ ] Landing page loads correctly
   - [ ] Google OAuth login works
   - [ ] Email authentication works (if used)
   - [ ] Student dashboard loads
   - [ ] Admin dashboard loads (if applicable)
   - [ ] Exam flow works (overview, instructions, run, submit, review)
   - [ ] Database queries execute correctly
   - [ ] Error pages work correctly
   - [ ] Mobile responsive design works

### 4.3 Post-Deployment Verification

- [ ] Verify all routes are accessible
- [ ] Test authentication flows thoroughly
- [ ] Check browser console for errors
- [ ] Verify Supabase connections
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Check page load speeds
- [ ] Verify SSL certificate is valid

---

## 📝 Phase 5: Documentation & Cleanup

### 5.1 Update Documentation

- [ ] Update `README.md` with Cloudflare Pages deployment instructions
- [ ] Update deployment URL references
- [ ] Document domain configuration
- [ ] Update environment variable documentation
- [ ] Document any Cloudflare-specific configurations

### 5.2 Cleanup Old Deployment

**After Successful Migration** (wait 1-2 weeks):
- [ ] Remove old Vercel redirect URLs from Google OAuth
- [ ] Remove old Vercel redirect URLs from Supabase (or keep as backup)
- [ ] Document Vercel deployment as archived
- [ ] Consider deleting Vercel project (optional)

### 5.3 Ongoing Maintenance

- [ ] Set up Cloudflare Pages deployment notifications
- [ ] Monitor Cloudflare Analytics
- [ ] Set up error tracking (optional)
- [ ] Document any Cloudflare-specific optimizations

---

## 🔍 Phase 6: Cloudflare-Specific Optimizations

### 6.1 Performance Optimizations

**Cloudflare Pages Benefits**:
- ✅ Automatic CDN distribution
- ✅ Edge caching
- ✅ Global performance
- ✅ Free SSL certificates

**Optional Optimizations**:
- [ ] Configure Cloudflare Page Rules for caching
- [ ] Set up Cloudflare Workers for edge logic (if needed)
- [ ] Enable Cloudflare Analytics
- [ ] Configure compression settings

### 6.2 Security Enhancements

**Cloudflare Security Features**:
- [ ] Enable Cloudflare Security Level (Medium recommended)
- [ ] Configure WAF rules if needed
- [ ] Enable Bot Fight Mode (optional)
- [ ] Set up DDoS protection (automatic)

### 6.3 Advanced Features (Optional)

- [ ] Set up Cloudflare Workers for additional serverless functions
- [ ] Configure Cloudflare R2 for file storage (if needed)
- [ ] Set up Cloudflare Images for image optimization
- [ ] Enable Cloudflare Stream for video (if applicable)

---

## ⚠️ Potential Challenges & Solutions

### Challenge 1: Next.js Static Export Compatibility

**Issue**: Cloudflare Pages may require static export for Next.js.

**Solution**: 
- Verify if current build works with Cloudflare Pages
- If issues occur, may need to configure `output: 'export'` in `next.config.mjs`
- Review dynamic routes and ensure they're compatible

**Action**: Test build locally first.

### Challenge 2: Server-Side Features

**Issue**: If any server-side features exist, they won't work on Cloudflare Pages.

**Current Status**: ✅ Application appears fully client-side - should be compatible.

**Action**: Verify no API routes or server actions are used.

### Challenge 3: Environment Variables

**Issue**: Environment variables need to be configured in Cloudflare.

**Solution**: 
- Configure all `NEXT_PUBLIC_*` variables in Cloudflare Pages dashboard
- Ensure variables are set for Production and Preview environments

### Challenge 4: Domain DNS Propagation

**Issue**: DNS changes can take time to propagate.

**Solution**: 
- Use Cloudflare DNS for faster propagation
- Test with Pages subdomain first
- Monitor DNS propagation status

### Challenge 5: OAuth Redirect URLs

**Issue**: Multiple services need redirect URL updates.

**Solution**: 
- Update Supabase URLs first
- Update Google OAuth URLs
- Test thoroughly before finalizing
- Keep old URLs temporarily for rollback

---

## 📊 Migration Timeline Estimate

### Fast Track (1-2 days)
- Day 1: Domain registration, Cloudflare setup, initial deployment
- Day 2: Configuration updates, testing, DNS propagation

### Recommended (1 week)
- Day 1-2: Planning and domain registration
- Day 3: Cloudflare Pages setup and initial deployment
- Day 4: Configuration updates (Supabase, Google OAuth)
- Day 5: Testing and bug fixes
- Day 6-7: Monitoring and final adjustments

### Conservative (2 weeks)
- Week 1: Setup and configuration
- Week 2: Testing and gradual rollout

---

## ✅ Final Checklist

### Before Migration
- [ ] Domain registered
- [ ] Cloudflare account created
- [ ] Repository connected to Cloudflare Pages
- [ ] Build tested locally
- [ ] Environment variables documented

### During Migration
- [ ] Initial deployment successful
- [ ] Domain configured
- [ ] DNS records set up
- [ ] SSL certificate active
- [ ] Supabase URLs updated
- [ ] Google OAuth URLs updated

### After Migration
- [ ] All functionality tested
- [ ] Authentication flows verified
- [ ] Database connections confirmed
- [ ] Performance validated
- [ ] Documentation updated
- [ ] Team notified of new URL

### Post-Migration (1 week later)
- [ ] Monitor error rates
- [ ] Check analytics
- [ ] Remove old Vercel URLs
- [ ] Final cleanup completed

---

## 📞 Support & Resources

### Cloudflare Resources
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Cloudflare Pages Next.js Guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [Cloudflare Support](https://support.cloudflare.com/)

### Domain Registration
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/)
- Domain availability checkers

### Next.js Resources
- [Next.js Static Export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

## 🎯 Success Criteria

Migration is considered successful when:
1. ✅ Application is accessible on new domain
2. ✅ All authentication methods work correctly
3. ✅ Database connections are stable
4. ✅ No functionality is broken
5. ✅ Performance is equal or better than Vercel
6. ✅ SSL certificate is active and valid
7. ✅ All redirect URLs are updated and working

---

## 📝 Notes

- **Domain Name**: Consider trademark implications of "HSAcademy"
- **Backup Plan**: Keep Vercel deployment active during initial migration period
- **Rollback**: Document rollback procedure in case of critical issues
- **Cost**: Cloudflare Pages free tier should be sufficient initially

---

**Document Version**: 1.0
**Last Updated**: 2025
**Prepared For**: HSAcademy Migration Project

