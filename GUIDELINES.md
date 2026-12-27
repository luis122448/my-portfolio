# Guidelines

Rules for anyone (people or AI agents) changing this repository.

## 1. The stack is frozen

It is **forbidden to change the stack or the technology of the app**. That includes:

- Replacing, adding or removing frameworks or libraries (Angular, Angular SSR/Express, Tailwind CSS, Flowbite, Swiper, etc.).
- Upgrading major versions (e.g. Angular 18 → 19, Tailwind 3 → 4, Express 4 → 5).
- Changing the build system, the SSR/prerender setup, the runtime (Node in Docker) or the hosting model.
- Rewriting components in another language, framework or styling approach.

**Only exception: security patches.** Updating a dependency to fix a known vulnerability is allowed, using the smallest version bump that fixes it (patch/minor), without changing how the app is built or works.

Anything else is limited to content, styles, SEO/meta, assets and bug fixes within the current stack.

## 2. Repository and deploys

- The source of truth is **GitLab** (remote `gitlab`, `git.bbg.pe`). Work, branches and merges happen there.
- GitHub (`github.com/luis122448/my-portfolio`) is a **read-only mirror** of `main`: never commit or open PRs there; sync it with `git push https://github.com/luis122448/my-portfolio.git main` after pushing to GitLab.
- A push to `main` runs `.gitlab-ci.yml` and **deploys to production** (https://bbg.pe). Make sure `npm run build` passes before pushing.

## 3. Privacy

The site and the published CV must not show a phone number, a home address or a WhatsApp link.
