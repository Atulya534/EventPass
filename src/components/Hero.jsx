
function Hero() {
  return (
    <section className="bg-blue-50 px-5 sm:px-8 md:px-16 py-10 md:py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

        {/* Left side */}
        <div className="text-left">
          <p className="text-blue-600 font-semibold mb-4 text-sm sm:text-base">
            YOUR CAMPUS, YOUR EVENTS
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Discover Events.
            <br />
            Create Memories.
          </h1>

          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-lg">
            Explore exciting college events, connect with
            people and never miss an opportunity to participate.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">
            Explore Events →
          </button>
        </div>

        {/* Right side */}
        <div className="flex justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8 w-full max-w-md border border-blue-100">

            <p className="text-sm text-blue-600 font-semibold mb-3">
              UPCOMING HIGHLIGHT
            </p>

            <div className="bg-blue-100 rounded-xl p-6 sm:p-8 text-center mb-5">
              <span className="text-5xl">🎓</span>

              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-4">
                Campus Tech Fest
              </h2>

              <p className="text-gray-600 mt-2">
                Innovation • Coding • Creativity
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-600">
              <span>15 February 2027</span>
              <span>Main Auditorium</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
