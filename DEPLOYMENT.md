# CodeCollab Platform - Deployment Guide

## Deployment to Vercel

This guide will help you deploy your CodeCollab platform to Vercel for production use.

### Prerequisites

1. Node.js installed on your machine
2. Vercel account (free at [vercel.com](https://vercel.com))
3. Git installed and configured

### Quick Deploy (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project root**
   ```bash
   npm run deploy
   ```

4. **Follow the prompts:**
   - Link to existing project? **No**
   - Project name? **code-collab-platform** (or your choice)
   - Directory? **.** (current directory)
   - Override settings? **No**

### Manual Deploy Steps

1. **Build the React app**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

### What's Configured

✅ **React Frontend**: Built and deployed to Vercel's edge network
✅ **Backend API**: Serverless functions for project management
✅ **Real-time Collaboration**: WebSocket connections via Socket.io
✅ **Environment Variables**: Automatic handling of dev/prod URLs
✅ **Automatic HTTPS**: Free SSL certificate included

### Your Live Application

After deployment, your application will be available at:
- **URL**: `https://your-project-name.vercel.app`
- **API**: `https://your-project-name.vercel.app/api/projects`
- **Socket**: `https://your-project-name.vercel.app/api/socket`

### Features Available in Production

- ✅ Create new coding projects
- ✅ Real-time code collaboration
- ✅ Live cursor tracking
- ✅ User presence indicators
- ✅ Syntax highlighting with Monaco Editor
- ✅ Multiple programming language support

### Environment Configuration

The application automatically switches between development and production modes:

**Development (.env.development)**:
- API: `http://localhost:9999/api`
- Socket: `http://localhost:9999`

**Production (.env.production)**:
- API: `/api`
- Socket: `/`

### Troubleshooting

**WebSocket Connection Issues**:
- Vercel supports Webockets through serverless functions
- Connection may take a few seconds to establish on first load

**Build Errors**:
- Ensure all dependencies are installed: `npm run install-all`
- Check TypeScript errors in the client code

**Deployment Fails**:
- Verify Vercel CLI is up to date: `npm update -g vercel`
- Check Vercel status at [vercel.com/status](https://vercel.com/status)

### Post-Deployment

1. **Test your application** by visiting the provided URL
2. **Create a test project** to verify all features work
3. **Share the URL** with collaborators to test real-time features
4. **Set up custom domain** (optional) in Vercel dashboard

### Limitations

- **Storage**: Currently uses in-memory storage (data resets on redeploy)
- **Users**: No authentication system yet
- **Files**: Limited to single file per project

### Next Steps

For production use, consider:
- Adding database storage (MongoDB/PostgreSQL)
- Implementing user authentication
- Adding file system operations
- Setting up custom domain

### Support

If you encounter issues:
1. Check Vercel deployment logs
2. Verify all files are committed to Git
3. Ensure build succeeds locally: `npm run build`
4. Check this guide for common solutions