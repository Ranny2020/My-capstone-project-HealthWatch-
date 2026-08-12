# Deploying HealthWatch Backend to Render

## Step-by-Step Deployment Guide

### 1. Prepare Your Backend Code
Your backend is now configured for Render:
- ✅ Added CORS support (`cors` package)
- ✅ Configured to listen on `0.0.0.0` (required for Render)
- ✅ Uses `process.env.PORT` for dynamic port assignment
- ✅ Frontend is configured to use `API_URL` (update after deployment)

### 2. Create a Render Account
1. Go to [render.com](https://render.com)
2. Sign up for a free account
3. Log in to your dashboard

### 3. Push Code to GitHub
1. Create a GitHub repository for your Capstone project
2. Push your local code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/capstone.git
   git branch -M main
   git push -u origin main
   ```

### 4. Deploy Backend to Render
1. Go to [render.com](https://render.com) and click **New +**
2. Select **Web Service**
3. Connect your GitHub account and select your repository
4. Configure the service:
   - **Name**: `capstone-backend` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Select Free tier (or Paid if you prefer)
5. Click **Create Web Service**
6. Wait for deployment (2-5 minutes)
7. Your backend URL will appear: `https://capstone-backend.onrender.com`

### 5. Update Frontend API URL
1. In [script.js](script.js), find this line at the top:
   ```javascript
   const API_URL = 'https://capstone-backend.onrender.com';
   ```
2. Replace with your actual Render URL (from step 4)
3. Save the file

### 6. Deploy Frontend to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up / Log in
3. Click **Add new site** → **Import an existing project**
4. Connect your GitHub repository
5. Configure:
   - **Build Command**: (leave empty - no build needed)
   - **Publish Directory**: `.` (root directory)
6. Click **Deploy site**
7. Your frontend URL will appear

### 7. Test Your Application
1. Visit your Netlify URL (e.g., `https://yoursite.netlify.app`)
2. Try signing up and logging in
3. Check browser DevTools (F12) → Network tab to verify API calls go to your Render backend

## Troubleshooting

### Backend not responding?
- Check Render dashboard → your service → Logs
- Ensure `cors` package is in `package.json`
- Verify API_URL in `script.js` matches your Render URL

### "CORS error" in browser?
- Confirm CORS is added to `server.js`
- Run: `npm install cors` locally, then push to GitHub
- Redeploy on Render

### Port issues?
- Render automatically assigns ports via `process.env.PORT`
- Don't hardcode port numbers

## Free Tier Notes
- **Render Free**: Spins down after 15 min of inactivity (first request takes ~30s)
- **Netlify Free**: Full hosting with auto-deployments
- For production: Upgrade Render to Paid plan

## Files Modified
- `server.js` - Added CORS, configured for production
- `package.json` - Added `cors` dependency
- `script.js` - Updated to use `API_URL` constant
