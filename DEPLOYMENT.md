# Portfolio Deployment Guide

This guide provides instructions for deploying your portfolio using either Vercel or Netlify with secure environment variables for EmailJS.

## Prerequisites
- GitHub repository with your portfolio code
- EmailJS account with service ID, template ID, and public key

## Environment Variables Setup
Your portfolio is configured to use the following environment variables for EmailJS:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

These are already configured in your local `.env` file and excluded from Git via `.gitignore`.

## Deploying with Vercel

1. **Push your code to GitHub**
   - Make sure your `.env` file is not included (check `.gitignore`)
   - The `vercel.json` configuration is already set up

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com/) and sign up/login with GitHub
   - Click "New Project" and import your portfolio repository
   - Select the repository and click "Import"

3. **Configure Environment Variables**
   - In the project settings, navigate to "Environment Variables"
   - Add the following variables with your actual values:
     - `VITE_EMAILJS_SERVICE_ID`
     - `VITE_EMAILJS_TEMPLATE_ID`
     - `VITE_EMAILJS_PUBLIC_KEY`

4. **Deploy**
   - Click "Deploy" and wait for the build to complete
   - Vercel will automatically detect your Vite project settings

5. **Verify Deployment**
   - Test your contact form to ensure EmailJS is working correctly
   - Check the browser console for any errors

## Deploying with Netlify

1. **Push your code to GitHub**
   - Make sure your `.env` file is not included (check `.gitignore`)

2. **Connect to Netlify**
   - Go to [Netlify](https://www.netlify.com/) and sign up/login with GitHub
   - Click "New site from Git" and select GitHub
   - Choose your portfolio repository

3. **Configure Build Settings**
   - Set the build command to: `npm run build`
   - Set the publish directory to: `dist`

4. **Configure Environment Variables**
   - Go to Site settings > Build & deploy > Environment
   - Add the following variables with your actual values:
     - `VITE_EMAILJS_SERVICE_ID`
     - `VITE_EMAILJS_TEMPLATE_ID`
     - `VITE_EMAILJS_PUBLIC_KEY`

5. **Deploy**
   - Click "Deploy site" and wait for the build to complete

6. **Configure Redirects for SPA**
   - Create a file named `_redirects` in the `public` folder with:
     ```
     /* /index.html 200
     ```
   - Or add to `netlify.toml`:
     ```toml
     [[redirects]]
       from = "/*"
       to = "/index.html"
       status = 200
     ```

7. **Verify Deployment**
   - Test your contact form to ensure EmailJS is working correctly
   - Check the browser console for any errors

## Troubleshooting

If your contact form isn't working in production:

1. Check browser console for errors
2. Verify environment variables are correctly set in Vercel/Netlify
3. Ensure EmailJS service is active and properly configured
4. Check that your template IDs match between EmailJS dashboard and environment variables