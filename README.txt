Practice 12: Enhancing My Deployment with Environment Variables
Name: Chaiyalerk Srisophon

Platform Used
Render (free tier web service), the same service I deployed in Practice 11

Live URL
https://[your-service-name].onrender.com/api/message

How I Modified My Code
In server.js I added this line near the top:

   const greeting = process.env.GREETING || 'Hello from your deployed app!';

The /api/message route now returns { message: greeting } instead of a hard-coded string. If GREETING is set on the server, the app uses that value. If it isn't set (like when I run it locally), it falls back to the default message, so the app never breaks. The rest of the app (the PORT variable from Practice 11, the POST route, and the landing page) stayed the same.

How I Set the Environment Variable
1. Pushed the updated server.js to my GitHub repo:
   git add .
   git commit -m "Practice 12: read greeting from GREETING env var"
   git push
2. In the Render Dashboard, opened my web service and went to the Environment tab.
3. Clicked Add Environment Variable and entered:
   Key: GREETING
   Value: Hello from Render!
4. Saved with "Save, rebuild, and deploy" so Render rebuilt the app with the new code and the new variable.
5. Waited for the deploy logs to show the service was live.

Testing and Verification
- Locally, without GREETING set, /api/message returned:
  {"message":"Hello from your deployed app!"}
- On Render, after the redeploy, /api/message returned:
  {"message":"Hello from Render!"}
The same code produced two different messages depending on the environment, which shows the configuration lives outside the code.

Issues Encountered
- Order of steps: Render auto-deploys when I push to GitHub, so pushing the code first triggered a deploy that still showed the default message because GREETING didn't exist yet. Adding the variable and choosing "Save, rebuild, and deploy" fixed it.
- Slow first load: The free tier sleeps after about 15 minutes of no traffic, so the first request can take 30 to 60 seconds.
