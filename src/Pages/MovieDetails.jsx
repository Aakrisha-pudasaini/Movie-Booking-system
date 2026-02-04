import SeatMap from "../components/SeatMap"
import { Link } from "react-router-dom"

export default function MovieDetails() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-4">Movie Details</h2>
      <SeatMap />
      <Link
        to="/confirmation"
        className="inline-block mt-6 bg-green-600 px-6 py-2 rounded text-white"
      >
        Confirm Booking
      </Link>
    </div>
  )
}
