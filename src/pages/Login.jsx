function Login() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 py-12 bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
          Welcome Back!
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Login to your EventPass account
        </p>

        <label className="block text-gray-700 mb-2">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border rounded-lg px-4 py-3 mb-5"
        />

        <label className="block text-gray-700 mb-2">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full border rounded-lg px-4 py-3 mb-6"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
          Login
        </button>

        <p className="text-center text-gray-500 mt-6 text-sm">
          Don't have an account? Sign up
        </p>
      </div>
    </div>
  );
}

export default Login;