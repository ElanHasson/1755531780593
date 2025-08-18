export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>What’s Next: Trends, Team Rollout Checklist, and Call to Action</h1>
      <ul>
        <li>What’s Next: Trends, Team Rollout Checklist, and Call to Action</li>
        <li>Trends to watch (fast):</li>
        <li>- Ephemeral, cloud-backed dev: prebuilds and Codespaces-style spin-ups slash time-to-first-commit.</li>
        <li>- Security and policy baked in: signed base images, SBOMs, and policy-as-code for dev images.</li>
        <li>- Heavier workloads in containers: GPUs for AI/ML, databases and services as sidecars.</li>
        <li>Team rollout checklist:</li>
        <li>- Standard base image + devcontainer Features; lock versions and extensions.</li>
        <li>- Define services (DB, cache) in compose; seed data scripts.</li>
        <li>- Secrets strategy (env files/secret store), no secrets in git.</li>
        <li>- Enable prebuilds; align CI with the devcontainer.</li>
        <li>- Add onboarding docs, Make/Task targets, and a support channel.</li>
        <li>- Pilot with 1–2 repos; measure time-to-first-PR and env-issue rate.</li>
        <li>Call to action:</li>
        <li>- This week: open a PR adding /.devcontainer to one repo using the team template.</li>
        <li>- Next sprint: enable prebuilds, run a 30‑min enablement session, and track metrics.</li>
        <li>- Share feedback; we’ll iterate the template and roll out org-wide.</li>
      </ul>
    </div>
  );
}