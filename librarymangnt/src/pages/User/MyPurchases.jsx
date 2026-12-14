import { useEffect, useState } from "react";
import api from "../../services/api.js";
import { toast } from "react-toastify";
import Loader from "../../components/ui/Loader.jsx";

const MyPurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await api.get("/mypurchases", { withCredentials: true });
        setPurchases(res.data.purchases || []);
      } catch (error) {
        toast.error("Failed to load your purchases");
        console.error("Error fetching purchases", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 mt-20">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        🛍️ My Purchases
      </h1>

      {purchases.length === 0 ? (
        <p className="text-gray-600 text-center mt-10">
          You haven’t purchased any books yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {purchases.map((p) => {
            const purchaseDate = new Date(p.createdAt);

            return (
              <div
                key={p._id}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition duration-300"
              >
                {/* Book Image */}
                <img
                  src={
                    p.book?.thumbnailphoto ||
                    "https://via.placeholder.com/200x250"
                  }
                  alt={p.book?.name}
                  className="w-full h-56 object-cover rounded-md"
                />

                {/* Title */}
                <h3 className="font-bold mt-3 text-gray-800 text-lg">
                  {p.book?.name}
                </h3>

                {/* Details */}
                <div className="mt-2 text-sm text-gray-700 space-y-1">
                  <p>
                    <strong>Author:</strong>{" "}
                    {p.book?.author?.fullname || "Unknown"}
                  </p>

                  <p>
                    <strong>Genre:</strong> {p.book?.genre}
                  </p>

                  <p>
                    <strong>Price Paid:</strong> ₹
                    {p.amount?.toLocaleString() || p.book?.price}
                  </p>

                  <p>
                    <strong>Purchased On:</strong>{" "}
                    {purchaseDate.toLocaleDateString()}
                  </p>
                </div>

                {/* Status Banner */}
                <div className="mt-4 w-full text-center py-2 rounded-lg bg-green-100 text-green-700 font-semibold">
                  Purchased Successfully
                </div>

                {/* Payment Status */}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyPurchases;
