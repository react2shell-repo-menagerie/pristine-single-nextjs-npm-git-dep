export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>Git URL Dependency Scanner Gap Test</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        
        <p>This variant uses a regular npm version specifier (15.1.9).</p>
        
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>Test Scenario:</h3>
        <p><strong>Next.js specified as Git URL with vulnerable tag</strong></p>
        <ul>
          <li>Dependency: <code>github:vercel/next.js#v15.1.0</code></li>
          <li>Scanner must parse the Git URL and extract the tag</li>
          <li>Tag <code>v15.1.0</code> maps to version 15.1.0 (vulnerable)</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Git URL Formats:</h3>
        <p>npm supports several Git URL formats:</p>
        <ul>
          <li><code>github:owner/repo#tag</code></li>
          <li><code>git+https://github.com/owner/repo.git#tag</code></li>
          <li><code>git+ssh://git@github.com/owner/repo.git#tag</code></li>
          <li><code>git://github.com/owner/repo.git#tag</code></li>
        </ul>
        <p>
          <strong>Expected Scanner Behavior:</strong> Should parse Git URL, extract
          tag/commit/branch, and resolve to a version for vulnerability checking.
        </p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8d7da', borderRadius: '4px' }}>
        <h3>Known Limitation:</h3>
        <p>
          Most vulnerability scanners mark Git URL dependencies as "unparseable"
          and skip them entirely. This test documents that gap.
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
