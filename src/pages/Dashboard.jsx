function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Student Dashboard
      </h1>

      <p className="text-gray-600 text-lg mb-8">
        Welcome to your EventPass dashboard!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl">
          <h2 className="text-xl font-bold text-blue-700">My Events</h2>
          <p className="text-gray-600 mt-2">View your registered events.</p>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl">
          <h2 className="text-xl font-bold text-blue-700">Upcoming</h2>
          <p className="text-gray-600 mt-2">Explore upcoming campus events.</p>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl">
          <h2 className="text-xl font-bold text-blue-700">Profile</h2>
          <p className="text-gray-600 mt-2">Manage your student details.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;