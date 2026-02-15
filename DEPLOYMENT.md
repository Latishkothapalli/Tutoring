# TutorConnect Deployment Configuration

## Deploy to Heroku

### Prerequisites
- Heroku account: https://signup.heroku.com/
- Heroku CLI installed: https://devcenter.heroku.com/articles/heroku-cli

### Steps
1. Login to Heroku CLI:
   ```bash
   heroku login
   ```

2. Create a new Heroku app:
   ```bash
   heroku create your-app-name
   ```

3. Deploy the application:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku master
   ```

4. Open your deployed app:
   ```bash
   heroku open
   ```

## Deploy to Vercel

### Prerequisites
- Vercel account: https://vercel.com/signup
- Vercel CLI installed: npm i -g vercel

### Steps
1. Login to Vercel CLI:
   ```bash
   vercel login
   ```

2. Deploy the project:
   ```bash
   vercel --prod
   ```

## Deploy to Netlify

### Prerequisites
- Netlify account: https://app.netlify.com/signup
- Netlify CLI installed: npm i -g netlify-cli

### Steps
1. Login to Netlify CLI:
   ```bash
   netlify login
   ```

2. Deploy the project:
   ```bash
   netlify deploy --prod
   ```

## Manual Deployment

If deploying to a traditional hosting service:

1. Upload all files in this directory to your web server
2. Ensure your server can serve static files from the root directory
3. Configure your server to serve index.html for all routes (SPA setup)

## Important Notes

- The current server.js file is for local development only
- For production deployment, you may need to adjust the server configuration
- Static hosting services (like Netlify, Vercel) work best for this project
- If using a dynamic hosting service, ensure Node.js is supported