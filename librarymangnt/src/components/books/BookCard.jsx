import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import api from "../../services/api";

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const razorKey = import.meta.env.VITE_RAZORPAY_KEY;

  const {
    _id,
    name,
    description,
    genre,
    price,
    thumbnailphoto,
    availableCopies,
    author,
    createdAt,
  } = book;

  // Navigate to book details
  const handleDetails = () => {
    navigate(`/book/${_id}`);
  };

  // Borrow book
  const handleBorrow = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate("/borrow", { state: { book } });
  };

  // Buy book
  const handleBuy = async () => {
    if (!user) return navigate("/login");

    try {
      const res = await api.post("/create-order", {
        user_id: user._id,
        book_id: _id,
      });

      if (!res.data.success) {
        toast.error("Failed to create order");
        return;
      }

      initPay(res.data.order);
    } catch (error) {
      console.error(error);
      toast.error("Payment initialization failed");
    }
  };

  // Razorpay checkout
  const initPay = (order) => {
    const options = {
      key: razorKey,
      amount: order.amount,
      currency: order.currency,
      name: "Libraverse 📚",
      description: `Purchase: ${name}`,
      order_id: order.id,

      handler: async (response) => {
        try {
          const verifyRes = await api.post("/verify-payment", {
            ...response,
            book_id: _id,
            user_id: user._id,
          });

          if (verifyRes.data.success) {
            toast.success(`Payment successful for "${name}"`);
          } else {
            toast.error("Payment verification failed");
          }
        } catch (err) {
          console.error(err);
          toast.error("Error verifying payment");
        }
      },

      theme: {
        color: "#2563EB",
      },

      modal: {
        ondismiss: () => {
          toast.info("Payment cancelled.");
        },
      },

      prefill: {
        name: user?.fullname || "",
        email: user?.email || "",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div
      className="bg-black rounded-2xl overflow-hidden shadow-[0_0_15px_white]
      hover:shadow-[0_0_30px_white] transition-opacity duration-300
      ml-5 mr-5 flex flex-col justify-between h-full"
    >
      {/* Thumbnail */}
      <div className="relative cursor-pointer" onClick={handleDetails}>
        <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {genre}
        </span>

        <span className="absolute top-2 right-2 bg-white text-green-600 text-xs font-semibold px-3 py-1 rounded-full shadow-md">
          {availableCopies} left
        </span>

        <div className="mt-10">
          <img
            src={thumbnailphoto || "https://via.placeholder.com/400x250"}
            alt={name}
            className="w-76 h-46 object-contain mx-auto mt-3"
          />
        </div>
      </div>

      {/* Book Info */}
      <div className="p-4">
        <h2
          onClick={handleDetails}
          className="text-xl font-bold text-white cursor-pointer hover:underline"
        >
          {name}
        </h2>

        <p className="text-gray-500 mt-1 text-sm line-clamp-2">{description}</p>

        {/* Metadata */}
        <div className="flex items-center text-sm text-gray-500 mt-2 justify-between">
          <span>🧑 {author?.fullname}</span>
          <span>📅 {new Date(createdAt).toLocaleDateString()}</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-4 mb-4">
          <p className="text-lg font-bold text-white">
            ₹{price?.toLocaleString()}
          </p>

          <button
            onClick={handleDetails}
            className="text-yellow-200 hover:text-yellow-300 text-sm font-semibold underline cursor-pointer"
          >
            View Details →
          </button>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={handleBuy}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg w-1/2 px-2 py-1 cursor-pointer"
          >
            Buy Now
          </button>

          <button
            onClick={handleBorrow}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-lg w-1/2 px-2 py-1 cursor-pointer"
          >
            Borrow Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
