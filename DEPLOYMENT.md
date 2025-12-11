# Deployment Guide - HR Workflow Designer

## ✅ Pre-Deployment Checklist

- [x] Git initialized in project directory
- [x] Initial commit created
- [x] API service updated for production (uses environment variables)
- [x] All files committed

## Step 1: Push to GitHub

### 1.1 Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **+** icon (top right) → **New repository**
3. Repository name: `hr-workflow-designer`
4. Description: "HR Workflow Designer - React Flow Application"
5. Choose **Public** (or Private)
6. **DO NOT** check "Initialize with README" (you already have one)
7. Click **Create repository**

### 1.2 Connect and Push

Run these commands in your terminal (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd C:\Users\VC\Downloads\Tredence-HR

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/hr-workflow-designer.git

# Push to GitHub
git push -u origin main
```

**If you get authentication errors:**
- Use a Personal Access Token instead of password
- Create token: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
- Generate with `repo` permissions
- Use token as password when pushing

---

## Step 2: Deploy Backend API on Render

### 2.1 Sign Up for Render

1. Go to [render.com](https://render.com)
2. Click **Get Started for Free**
3. Sign up with **GitHub** (recommended - easier authentication)

### 2.2 Deploy Web Service (Backend)

1. In Render dashboard, click **New +** → **Web Service**
2. Connect your GitHub account if prompted
3. Select your repository: `hr-workflow-designer`
4. Configure the service:

   **Settings:**
   - **Name**: `hr-workflow-api`
   - **Environment**: `Node`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Build Command**: `npm install`
   - **Start Command**: `node server.cjs`
   - **Plan**: **Free**

5. Click **Create Web Service**
6. Wait for deployment (2-3 minutes)
7. **Copy the service URL** (e.g., `https://hr-workflow-api.onrender.com`)

**Important:** Save this URL - you'll need it for the frontend deployment!

---

## Step 3: Deploy Frontend on Render

### 3.1 Create Static Site

1. In Render dashboard, click **New +** → **Static Site**
2. Connect your repository: `hr-workflow-designer`
3. Configure the site:

   **Settings:**
   - **Name**: `hr-workflow-designer`
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Plan**: **Free**

### 3.2 Add Environment Variable

1. In your Static Site settings, go to **Environment** tab
2. Click **Add Environment Variable**
3. Add:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://hr-workflow-api.onrender.com` (your backend URL from Step 2)
4. Click **Save Changes**
5. Render will automatically redeploy with the new environment variable

### 3.3 Wait for Deployment

- Build takes 2-3 minutes
- You'll get a URL like: `https://hr-workflow-designer.onrender.com`

---

## Step 4: Test Your Deployment

1. Open your frontend URL in a browser
2. Test the application:
   - ✅ Drag nodes from sidebar
   - ✅ Connect nodes
   - ✅ Configure nodes
   - ✅ Run simulation

---

## Troubleshooting

### API Not Working
- Check that backend service is running (not sleeping)
- Verify environment variable `VITE_API_URL` is set correctly
- Check browser console for errors

### Build Fails
- Check build logs in Render dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Slow First Request
- Free tier services "spin down" after inactivity
- First request after inactivity may take 30-60 seconds
- Subsequent requests are fast

### CORS Errors
- If you see CORS errors, update `server.cjs` to allow your frontend domain:
```javascript
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
```

---

## Quick Reference

### Git Commands
```bash
# After making changes
git add .
git commit -m "Your message"
git push
```

### Render URLs
- Backend API: `https://hr-workflow-api.onrender.com`
- Frontend: `https://hr-workflow-designer.onrender.com`

### Environment Variables
- `VITE_API_URL`: Backend API URL (set in Render Static Site settings)

---

## Success! 🎉

Your HR Workflow Designer is now live and accessible via the Render URL!

