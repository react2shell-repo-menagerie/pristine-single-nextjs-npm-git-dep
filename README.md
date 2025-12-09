# single-nextjs-npm-git-dep - PRISTINE

This project uses a Git URL dependency that brings in a safe Next.js version.

## Project Type
Next.js app with Git URL dependency pointing to package with vulnerable next - scanner gap test

## Test Scenario

This test case verifies that vulnerability scanners can detect vulnerabilities
in packages installed via Git URL dependencies.

### Git URL Dependency
```json
{
  "dependencies": {
    "dummy-git-dep": "git+https://github.com/react2shell-repo-menagerie/main.git#path:dependencies/next-15-1-9"
  }
}
```

The `dummy-git-dep` package has `next@15.1.9` in its dependencies.

## Why This Matters

Git URL dependencies are used for:
- Testing unreleased versions
- Using forks with patches
- Pinning to specific commits
- Avoiding npm registry (air-gapped environments)

If scanners can't analyze Git URL dependencies, vulnerabilities in their
transitive dependencies go undetected.

## Git URL Formats

npm supports these formats:
- `github:owner/repo#path:subdir` (subdirectory)
- `github:owner/repo#tag` (shorthand)
- `git+https://github.com/owner/repo.git#tag`

## Expected Scanner Behavior

### Detection Phase
- Should fetch/clone the git dependency
- Should analyze the package.json of the git dep
- Should detect vulnerable transitive dependencies (next@15.1.0)

### Fix Phase
- Should recommend using npm overrides to patch transitive deps
- Or flag that the git dep itself needs updating

## Known Limitations

Most scanners skip Git URL dependencies because:
1. Requires network access to fetch the repo
2. Adds complexity to dependency resolution
3. May need authentication for private repos

This test documents that gap.

## Variant: pristine

## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.
