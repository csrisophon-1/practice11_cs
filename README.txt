Practice 11: Deploying My Application
Name: [Your Name]

Platform Used
Render (free tier web service)

Live URL
https://[your-service-name].onrender.com

What's Deployed
The Express server I built in Practices 9 and 10. It has a GET route at /api/message that returns a JSON greeting and a POST route at /api/notes that validates a name and note and sends back a confirmation. I also added a small landing page at the root URL with buttons that call both routes, so the live app can be tested straight from the browser.

Deployment Process
1. Updated server.js to listen on process.env.PORT (falling back to 3000 locally) and confirmed package.json has "start": "node server.js".
2. Tested locally with npm install and npm start.
3. Added a .gitignore so node_modules isn't uploaded, then pushed the project to a GitHub repository:
   git init
   git add .
   git commit -m "Practice 11 deployment"
   git branch -M main
   git remote add origin https://github.com/[username]/practice11_cs.git
   git push -u origin main
4. Created a free Render account, chose New > Web Service, and connected the GitHub repo.
5. Used these settings:
   Language: Node
   Build Command: npm install
   Start Command: npm start
   Instance Type: Free
6. Clicked Deploy and watched the logs until it showed "Your service is live."
7. Opened the onrender.com URL, then tested /api/message and the POST form on the landing page.

Issues and Fixes
- Hard-coded port: My server originally used app.listen(3000). Render assigns its own port through the PORT environment variable, so a hard-coded port would fail the health check. I changed it to process.env.PORT || 3000 so it works both locally and on Render.
- "Cannot GET /" at the root URL: The app only had /api routes, so the main URL showed an error page. I added a public/index.html served with express.static so the root URL loads a page.
- Slow first load: Render's free tier spins the app down after 15 minutes of no traffic, so the first request after that takes around 30 to 60 seconds. This is expected on the free plan, not a bug.
