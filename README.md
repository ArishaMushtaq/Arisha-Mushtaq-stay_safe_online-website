# CyberSafe website chatbot

The site includes a cybersecurity-focused AI chat assistant. The browser sends
chat messages to the local server, and the server calls the Gemini API. The API
key is kept in an environment variable and is never placed in browser code.

## Requirements

- Node.js 20.6 or newer
- A Gemini API key with API access

## Run locally (Windows PowerShell)

Add your Gemini API key to the `.env` file in the project folder:

```text
GEMINI_API_KEY=your-api-key
```

Keep the `.env` file private. Do not paste the key into `script.js`,
`index.html`, or any other browser-accessible file.

In PowerShell, change to the project folder and start the server:

```powershell
cd "C:\Users\User\Desktop\stay_safe_online"
node --env-file=.env server.js
```

Then open `http://127.0.0.1:3000` in your browser. To select a different Gemini
model available to your API account, add a `GEMINI_MODEL=...` line to `.env`.
The default is `gemini-3.8-flash`.

### Open from another phone or computer

Start the server and find this computer's local IPv4 address with:

```powershell
ipconfig
```

Open `http://<your-computer-ip>:3000` on devices connected to the same Wi-Fi.
The server listens on all network interfaces, but Windows Firewall may ask you
to allow Node.js access. Allow it only on your private network.

### Deploy to Netlify

The included `netlify.toml` publishes the static files and creates a Netlify
serverless function for `/api/chat`.

1. Push the project to GitHub.
2. In Netlify, create a new site from that repository.
3. Keep the build command empty and set the publish directory to `.`.
4. In **Site configuration > Environment variables**, add `GEMINI_API_KEY`.
   Optionally add `GEMINI_MODEL`.
5. Deploy the site.

Do not upload `.env`; it is excluded by `.gitignore`. Netlify settings must be
entered in the Netlify dashboard instead.

Chat messages are sent to Gemini to generate answers. This website does not
save chat history. Do not enter passwords, verification codes, or sensitive
personal information into the chat.
