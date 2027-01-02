
function Card({ title, date, venue }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 border">
      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {title}
      </h2>

      <p className="text-gray-600 mb-2">
        Date: {date}
      </p>

      <p className="text-gray-600 mb-4">
        Venue: {venue}
      </p>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        View Details
      </button>
    </div>
  );
}

export default Card;
