export default function TestPage() {
  return (
    <div>
      <h1>Firebase Test</h1>

      <pre>
        {JSON.stringify(
          {
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
          },
          null,
          2,
        )}
      </pre>
    </div>
  );
}
