# AetherChat - Your Intelligent AI Companion

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/taj0207/aetherchat-your-intelligent-ai-companion)

AetherChat is a visually stunning, high-performance AI chat application designed to be a clone of ChatGPT, built upon Cloudflare's serverless infrastructure. It leverages the power of Cloudflare Agents and Durable Objects for stateful, persistent conversations. The application features a minimalist and elegant user interface, focusing on clarity, usability, and a delightful user experience.

## ✨ Key Features

- **Real-time Streaming:** AI responses are streamed in real-time for a dynamic and engaging user experience.
- **Persistent Conversations:** Seamlessly manage and revisit past conversations, powered by Cloudflare Durable Objects.
- **Elegant & Responsive UI:** A minimalist interface built with shadcn/ui and Tailwind CSS that looks beautiful on any device.
- **Model Selection:** Easily switch between different AI models to suit your needs.
- **Serverless Architecture:** Built entirely on the Cloudflare stack for infinite scalability and performance.
- **Tool Usage:** The AI can leverage tools like web search to provide more accurate and up-to-date information.

## 🚀 Technology Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS, shadcn/ui, Zustand, Framer Motion
- **Backend:** Cloudflare Workers, Hono
- **State Management:** Cloudflare Agents (Durable Objects)
- **AI Integration:** Cloudflare AI Gateway, OpenAI SDK

## 🛠️ Getting Started

Follow these instructions to get a local copy up and running for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later)
- [Bun](https://bun.sh/)
- A [Cloudflare account](https://dash.cloudflare.com/sign-up)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed and authenticated: `bunx wrangler login`

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/aether_chat.git
    cd aether_chat
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

### Configuration

For local development, create a `.dev.vars` file in the root of the project and add your Cloudflare AI Gateway credentials.

**.dev.vars**
```ini
CF_AI_BASE_URL="https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID/openai"
CF_AI_API_KEY="your-cloudflare-api-key"
```

Replace `YOUR_ACCOUNT_ID` and `YOUR_GATEWAY_ID` with your actual Cloudflare details.

## 💻 Development

To start the local development server, which includes the Vite frontend and the Wrangler dev server for the worker, run:

```bash
bun run dev
```

This will open the application in your browser, typically at `http://localhost:3000`. The frontend will hot-reload on changes, and the worker will restart automatically.

## ☁️ Deployment

Deploying the application to Cloudflare is a simple, one-command process.

1.  **Deploy the application:**
    ```bash
    bun run deploy
    ```
    This command will build the frontend application and deploy it along with the worker to your Cloudflare account.

2.  **Configure Secrets:**
    After deployment, you must add your AI Gateway credentials as secrets to the deployed worker.
    ```bash
    bunx wrangler secret put CF_AI_BASE_URL
    bunx wrangler secret put CF_AI_API_KEY
    ```
    You will be prompted to enter the secret values in your terminal.

Alternatively, deploy with a single click:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/taj0207/aetherchat-your-intelligent-ai-companion)

## 📂 Project Structure

-   `src/`: Contains all the frontend React application code.
    -   `components/`: Reusable UI components, including shadcn/ui primitives.
    -   `pages/`: The main pages of the application.
    -   `lib/`: Utility functions and the client-side chat service.
    -   `hooks/`: Custom React hooks.
-   `worker/`: Contains the Cloudflare Worker backend code.
    -   `agent.ts`: The core `ChatAgent` Durable Object class.
    -   `app-controller.ts`: The Durable Object for managing sessions.
    -   `userRoutes.ts`: Hono API routes for the application.
    -   `chat.ts`: Handles interaction with the AI model.
-   `wrangler.jsonc`: Configuration file for the Cloudflare Worker.

## ⚠️ Important Notice

Please be aware that this application utilizes AI models which are subject to usage limits. The number of requests that can be made to the AI servers is shared across all users of this application and may be rate-limited. Please use the service responsibly.

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.