export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>Git URL Dependency Scanner Gap Test</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        <p><strong>Git URL Dependency:</strong></p>
        <pre style={{ background: '#f0f0f0', padding: '0.5rem', borderRadius: '4px', overflow: 'auto' }}>
"dummy-git-dep": "git+https://github.com/react2shell-repo-menagerie/main.git#path:dependencies/next-15-1-9"
        </pre>
        <p>This package depends on <code>next@15.1.9</code> (safe).</p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>Test Scenario:</h3>
        <p><strong>Transitive Next.js dependency via Git URL package</strong></p>
        <ul>
          <li>Dependency: <code>git+https://github.com/react2shell-repo-menagerie/main.git#path:dependencies/next-15-1-9</code></li>
          <li>This git package has <code>next@15.1.9</code> in its dependencies</li>
          <li>Scanner must analyze dependencies of git URL packages</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Git URL Formats:</h3>
        <p>npm supports several Git URL formats:</p>
        <ul>
          <li><code>github:owner/repo#path:subdir</code></li>
          <li><code>github:owner/repo#tag</code></li>
          <li><code>git+https://github.com/owner/repo.git#tag</code></li>
        </ul>
        <p>
          <strong>Expected Scanner Behavior:</strong> Should fetch/clone the git dep,
          analyze its package.json, and check for vulnerable dependencies.
        </p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8d7da', borderRadius: '4px' }}>
        <h3>Known Limitation:</h3>
        <p>
          Most vulnerability scanners skip Git URL dependencies entirely.
          This test documents that gap.
        </p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>
    </main>
  )
}
