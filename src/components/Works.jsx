export default function Works() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold mb-8 text-center">Works</h2>

      <div className="space-y-8">
        {/* Project 1 */}
        <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-gray-800">
            Talent on Demand (Deloitte USI)
          </h3>
          <p className="mt-2 text-gray-600">
            Next.js · MongoDB · TypeScript · React · Azure
          </p>
        </div>

        {/* Project 2 */}
        <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-gray-800">
            Document Generator (Deloitte USI)
          </h3>
          <p className="mt-2 text-gray-600">
            ReactJS · Redux Toolkit · WebSocket · Node.js
          </p>
        </div>

        {/* Project 3 */}
        <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-gray-800">
            Employee Care Portal (HighRadius)
          </h3>
          <p className="mt-2 text-gray-600">React · MongoDB · Azure</p>
        </div>
      </div>
    </section>
  );
}
