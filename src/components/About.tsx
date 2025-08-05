// Simple About component
function About() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">About Page</h1>
      <p className="mb-2">
        tst is is the about page built with TanStack Router.
      </p>
      <p className="mb-2">
        We're using modern React patterns with type-safe routing.
      </p>
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Features:</h2>
        <ul className="list-disc list-inside">
          <li>Type-safe routing</li>
          <li>File-based routing</li>
          <li>Fast navigation</li>
          <li>Great developer experience</li>
        </ul>
      </div>
      {/* <Outlet /> */}
    </div>
  );
}
export default About;
// Create the about route
