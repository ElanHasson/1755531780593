export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>Best Practices and Pitfalls: Fast, Safe, and Parity-Driven Dev</h1>
      <ul>
        <li>Title: Best Practices and Pitfalls: Fast, Safe, and Parity-Driven Dev</li>
        <li>Duration: 3 minutes</li>
        <li>In three minutes, here’s how devcontainers change your flow—while keeping you fast, safe, and in parity with CI and prod.</li>
        <li>What devcontainers give you</li>
        <li>- Your entire dev environment as code: base image, tools, runtimes, services, editor settings, and tasks.</li>
        <li>- Predictable onboarding: clone, reopen in container, and you’re productive in minutes.</li>
        <li>- Parity: the same image and services locally, in CI, and in the cloud (e.g., Codespaces).</li>
        <li>Best practices for speed</li>
        <li>- Prebuild your devcontainer: build and cache images in CI or Codespaces so developers start instantly.</li>
        <li>- Slim your image: pin a minimal base (e.g., distro+language), add tools via Features, remove build deps in final stage.</li>
        <li>- Cache smartly: use BuildKit caches for package managers; mount per-language caches to speed rebuilds.</li>
        <li>- Avoid rebuild churn: COPY only what’s needed for installs; put rarely changed steps first.</li>
        <li>Best practices for safety</li>
        <li>- Run as a non-root user; drop unnecessary capabilities; avoid privileged containers.</li>
        <li>- Keep secrets out of images; use devcontainer secrets or your platform’s secret store.</li>
        <li>- Lock versions: pin base image digests and tool versions to prevent surprise drift.</li>
        <li>Best practices for parity</li>
        <li>- Align with CI: use the same base image and language versions; share the Dockerfile across dev and CI when possible.</li>
        <li>- Mirror services with Compose: same versions, ports, and health checks as prod-like.</li>
        <li>- Encode workflows as tasks: lint, test, build commands defined in devcontainer.json so everyone runs the same steps.</li>
        <li>Best practices for usability</li>
        <li>- Automate bootstrap: postCreateCommand to install deps; postStart for lightweight setup; keep idempotent.</li>
        <li>- Document quickstart: one-liner in README; include sample env files and seed scripts.</li>
        <li>- Handle permissions: set container user/UID to match host to avoid file ownership issues.</li>
        <li>Common pitfalls to avoid</li>
        <li>- Bloated images that take minutes to build; trim layers and tools you don’t need daily.</li>
        <li>- Unpinned versions; today’s green build, tomorrow’s mystery failure.</li>
        <li>- Abusing privileged docker-from-docker; prefer features or remote Docker with care.</li>
        <li>- Rebuild-on-edit Dockerfiles; structure layers to maximize cache hits.</li>
        <li>- Architecture mismatches on Apple Silicon; use multi-arch images or align platform explicitly.</li>
        <li>- Leaking secrets via env files checked into git.</li>
        <li>Quick checklist</li>
        <li>- Pin base image and tool versions.</li>
        <li>- Prebuild the image.</li>
        <li>- Non-root user and least privilege.</li>
        <li>- Compose for services with health checks.</li>
        <li>- Tasks + postCreateCommand for repeatable workflows.</li>
        <li>- Test the devcontainer in CI using the same config.</li>
        <li>Takeaway: Treat your dev environment like code. When your container matches CI and services, you get speed, safety, and true parity—without the “works on my machine” tax.</li>
      </ul>
    </div>
  );
}