import { useEffect, useState } from "react";
import api from "../../services/api.js";
import Loader from "../../components/ui/Loader.jsx";
import { BookOpenCheck } from "lucide-react";

const Returned = () => {
  const [returnedBooks, setReturnedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReturnedBooks = async () => {
      try {
        const response = await api.get("/user/returned/books", {
          withCredentials: true,
        });
        setReturnedBooks(response.data.returnedBooks || []);
      } catch (error) {
        console.error("Error fetching returned books", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReturnedBooks();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen pt-24 px-4 md:px-8 bg-gray-50">
      <h1 className="text-3xl text-blue-500 mb-8 text-center font-bold mt-8">
        Your Returned Books
      </h1>

      {returnedBooks.length === 0 ? (
        <p className="text-center text-gray-600">
          You haven’t returned any books yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {returnedBooks.map((item) => {
            const borrowDate = new Date(item.createdAt);
            const returnDate = new Date(item.updatedAt);
            const dueDate = new Date(
              borrowDate.getTime() + 15 * 24 * 60 * 60 * 1000,
            );

            const lateDays =
              returnDate > dueDate
                ? Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24))
                : 0;

            return (
              <div
                key={item._id}
                className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition duration-300"
              >
                {/* Book Image */}
                <img
                  src={
                    item.book_id?.thumbnailphoto ||
                    "https://via.placeholder.com/400x250"
                  }
                  alt={item.book_id?.name}
                  className="w-full h-56 object-cover rounded-md"
                />

                {/* Title */}
                <h2 className="text-lg font-bold text-blue-600 mt-3 flex items-center gap-2">
                  <BookOpenCheck className="text-green-600" />
                  {item.book_id?.name}
                </h2>

                {/* Details */}
                <div className="mt-3 text-sm text-gray-700 space-y-1">
                  <p>
                    <strong>Author:</strong>{" "}
                    {item.book_id?.author?.fullname || "Unknown"}
                  </p>

                  <p>
                    <strong>Issued On:</strong>{" "}
                    {borrowDate.toLocaleDateString()}
                  </p>

                  <p>
                    <strong>Due Date:</strong> {dueDate.toLocaleDateString()}
                  </p>

                  <p>
                    <strong>Returned On:</strong>{" "}
                    {returnDate.toLocaleDateString()}
                  </p>
                </div>

                {/* ✅ Status Section */}
                <div
                  className="mt-4 text-center rounded-lg p-2 font-semibold w-full
  bg-green-100 text-green-700"
                >
                  Returned Successfully
                </div>

                <div
                  className={`text-center mt-2 font-semibold ${
                    lateDays > 0 ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {lateDays > 0 ? `Returned Late by ${lateDays} day(s) ❌` : ""}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Returned;
