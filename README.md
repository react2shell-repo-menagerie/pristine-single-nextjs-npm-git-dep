# single-nextjs-npm-git-dep - PRISTINE

This project contains pristine versions using regular npm version specifiers.

## Project Type
Next.js app with Git URL dependency (github:vercel/next.js#tag) - scanner gap test

## Test Scenario

This test case verifies that vulnerability scanners can parse and check
Git URL dependencies like `github:owner/repo#tag`.

### Git URL Dependency (CVE variant)
```json
{
  "dependencies": {
    "next": "github:vercel/next.js#v15.1.0"
  }
}
```

## Why This Matters

Git URL dependencies are used for:
- Testing unreleased versions
- Using forks with patches
- Pinning to specific commits
- Avoiding npm registry (air-gapped environments)

If scanners can't parse Git URLs, vulnerabilities in these dependencies go undetected.

## Git URL Formats

npm supports these formats:
- `github:owner/repo#tag` (shorthand)
- `git+https://github.com/owner/repo.git#tag`
- `git+ssh://git@github.com/owner/repo.git#tag`
- `git://github.com/owner/repo.git#tag`

The `#tag` can be:
- A Git tag (e.g., `v15.1.0`)
- A branch name (e.g., `main`)
- A commit SHA (e.g., `abc1234`)

## Expected Scanner Behavior

### Detection Phase
- Should parse Git URL and extract ref (tag/branch/commit)
- Should resolve tag `v15.1.0` to version 15.1.0
- Should flag as vulnerable

### Fix Phase
- Should update Git URL to use safe tag (e.g., `#v15.1.9`)
- Or recommend switching to npm registry version

## Known Limitations

Most scanners mark Git URLs as "unparseable" because:
1. Resolving tags to versions requires git/API access
2. Commit SHAs don't map to versions
3. Private repos need authentication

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
npm install  # May take longer due to Git clone
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

## Note

The CVE variant install may be slow as it clones the Next.js repo from GitHub.
