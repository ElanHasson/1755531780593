export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>Live Build: From Repo to Ready-to-Code (prebuilds + lifecycle hooks)</h1>
      <ul>
        <li>Live Build: From Repo to Ready-to-Code (prebuilds + lifecycle hooks)</li>
        <li>Today we’ll go from a cold repo to ready-to-code in seconds using devcontainers, prebuilds, and lifecycle hooks.</li>
        <li>Step 1 - Start from a repo that defines its environment</li>
        <li>I’m opening a repository that contains a .devcontainer folder. Here’s the devcontainer.json we’ll use:</li>
        <li>.devcontainer/devcontainer.json</li>
        <li><code>&#123;</code></li>
        <li>  "name": "web-api",</li>
        <li><code>  "build": &#123; "dockerfile": "Dockerfile" &#125;,</code></li>
        <li><code>  "features": &#123;</code></li>
        <li><code>    "ghcr.io/devcontainers/features/node:1": &#123; "version": "20" &#125;</code></li>
        <li><code>  &#125;,</code></li>
        <li>  "forwardPorts": [3000],</li>
        <li><code>  "customizations": &#123;</code></li>
        <li><code>    "vscode": &#123; "extensions": ["dbaeumer.vscode-eslint"] &#125;</code></li>
        <li><code>  &#125;,</code></li>
        <li>  "postCreateCommand": "npm ci",</li>
        <li>  "postStartCommand": "npm run dev",</li>
        <li>  "postAttachCommand": "echo Ready to code"</li>
        <li><code>&#125;</code></li>
        <li>- postCreateCommand installs dependencies once when the container is created.</li>
        <li>- postStartCommand launches the dev server every time the container starts.</li>
        <li>- postAttachCommand runs after the editor attaches (great for quick tips).</li>
        <li>Step 2 - Prebuilds remove the wait</li>
        <li>I’ve enabled a prebuild for the main branch. That means the container image and post-create setup (like npm ci) are done ahead of time on fresh commits. When I start the workspace, only the quick postStart and postAttach steps run.</li>
        <li>Step 3 - Live open</li>
        <li>I’ll open the workspace now. Notice: no local setup, no dotfile juggling. The environment comes up with Node 20, ESLint ready, and our port forwarded.</li>
        <li>In the terminal I can verify:</li>
        <li>- node -v  -&amp;gt; shows Node 20</li>
        <li>- The dev server is already running (postStart did that) and port 3000 is forwarded.</li>
        <li>- Hitting the health endpoint returns OK.</li>
        <li>Step 4 - Why this changes your flow</li>
        <li>- Zero-setup onboarding: new contributors are productive in minutes.</li>
        <li>- Consistency: the environment is encoded as code, eliminating “works on my machine.”</li>
        <li>- Speed: prebuilds cache the heavy lifting; hooks automate the rest.</li>
        <li>- Confidence: what you code locally mirrors CI/CD.</li>
        <li>Takeaway</li>
        <li>Define the environment once in devcontainer.json, push it, prebuild it, and let lifecycle hooks do the repetitive work. Your repo becomes the runtime: open, code, ship.</li>
      </ul>
    </div>
  );
}