# PM Requirements Generator

A simple website for product managers. Describe your idea or feature; the backend uses **Claude** to generate PRDs, specs, user stories, OKRs, meeting agendas, and more.

## What you get

- **Frontend**: One page where you pick an output type, enter your prompt, and see the result.
- **Backend**: Node.js + Express server that calls the Anthropic Claude API. Your API key stays on the server (never in the browser).

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Add your Claude API key**

   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and set your key (get it from [Anthropic Console](https://console.anthropic.com/)):
     ```
     ANTHROPIC_API_KEY=your_actual_key_here
     ```

3. **Start the server**

   ```bash
   npm start
   ```

4. **Open the site**

   In your browser go to: **http://localhost:3000**

   **Important:** Use **http://** (not https). Keep the terminal where you ran `npm start` open—if you close it, the server stops and the site won’t load.

## Troubleshooting

- **"This site can’t be reached" / page doesn’t load**  
  The server isn’t running. In a terminal, go to the project folder and run:
  ```bash
  cd "/Users/abhiksmac/Desktop/PM - Complete System"
  npm start
  ```
  Then open **http://localhost:3000** again. Leave the terminal open.

- **"Port 3000 is in use"**  
  Another app is using port 3000. Either stop that app or use a different port:
  ```bash
  PORT=3001 npm start
  ```
  Then open **http://localhost:3001**.

## Usage

1. Choose **Output type** (e.g. PRD, Product spec, User stories, OKRs, Meeting agenda).
2. In **What do you need?**, describe your feature, goal, or rough idea.
3. Click **Generate**. The server sends your prompt to Claude and returns the generated text.
4. Use **Copy** to copy the result to your clipboard.

## Project structure

```
├── index.html       # Single page UI
├── css/style.css    # Styles
├── js/app.js        # Frontend logic (calls /api/generate)
├── server.js        # Express server + Claude integration
├── package.json
├── .env.example     # Template for .env
└── README.md
```

## Optional: change port

In `.env`:

```
PORT=4000
```

Then the app will run at http://localhost:4000.
