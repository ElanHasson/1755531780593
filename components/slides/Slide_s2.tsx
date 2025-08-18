export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>Anatomy of a Dev Container: devcontainer.json, Features, and Compose</h1>
      <ul>
        <li>Title: Anatomy of a Dev Container: devcontainer.json, Features, and Compose</li>
        <li>Let’s pull apart the anatomy of a dev container and see how it changes your flow.</li>
        <li>At the center is devcontainer.json, a small file in .devcontainer that declares your environment as code. Think of it as the contract for your project’s dev experience. You define the base runtime with either an image or a build (using a Dockerfile). Then you describe behavior: forwardPorts for previews, postCreateCommand to bootstrap tools or install dependencies, remoteUser to avoid root, and customizations so the editor opens with the right extensions and settings. You “Open Folder in Container,” and everyone lands in the same, reproducible setup-no more snowflake laptops.</li>
        <li>Features are plug-and-play capabilities you list under features. Instead of hand-writing install scripts, you drop in prebuilt building blocks-like Node.js with a specific version, GitHub CLI, or Docker-in-Docker-often with options. Features run during build, cache well, and are easy to pin, so upgrades are deliberate. This keeps your dev image lean, predictable, and fast to spin up.</li>
        <li>When your app needs more than one service-say a web API plus a database-Compose completes the picture. In devcontainer.json you reference your dockerComposeFile and point to the primary service you’ll develop in. Compose brings up the whole stack: your app container plus dependencies like Postgres or Redis. Ports are forwarded for you, data can persist via volumes, and tearing down the stack resets it back to a clean slate. You focus on coding; Compose handles the orchestration.</li>
        <li>How does this change your flow? Onboarding becomes: clone, open, code. Context switching is painless-each project carries its own tools and versions. Team consistency improves, and parity with CI increases because everyone builds against the same container definition. And whether you run locally or in Codespaces, the experience is identical.</li>
        <li>Quick mental model: devcontainer.json defines behavior and editor experience, Features add capabilities, and Compose brings along the rest of your stack. That’s your portable, repeatable dev environment in one folder.</li>
      </ul>
    </div>
  );
}