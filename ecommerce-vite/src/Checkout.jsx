import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { validatePromo, clearPromo } from "./features/promo/promoSlice";
import { placeOrder } from "./features/orders/ordersSlice";
import { clearCart } from "./features/cart/cartSlice";
import { fetchAddressesByUser, addAddress } from "./features/address/addressSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const cart = useSelector((s) => s.cart);
  const promo = useSelector((s) => s.promo);
  const addressState = useSelector((s) => s.address);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userId = 1; // 👤 replace later with logged-in user ID

  const [promoCode, setPromoCode] = useState("");
  const [selectedAddressId, setSelectedAddressId] = useState(null);

  // Form for new address
  const [newAddress, setNewAddress] = useState({
    fullName: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    phone: "",
  });

  useEffect(() => {
    dispatch(fetchAddressesByUser(userId));
  }, [dispatch, userId]);

  const applyPromo = async () => {
    try {
      await dispatch(validatePromo({ code: promoCode })).unwrap();
    } catch {
      alert("Invalid promo");
    }
  };

  const calculateDiscount = () => {
    if (!promo.applied) return 0;
    const { discountType, discountValue } = promo.applied;
    if (discountType === "PERCENTAGE") {
      return (cart.totalAmount * discountValue) / 100;
    }
    return discountValue;
  };

  const discountAmount = calculateDiscount();
  const totalAfterDiscount = Math.max(0, cart.totalAmount - discountAmount);

  const onAddAddress = async () => {
    try {
      await dispatch(addAddress({ ...newAddress, userId })).unwrap();
      setNewAddress({
        fullName: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
        country: "",
        phone: "",
      });
      dispatch(fetchAddressesByUser(userId));
      alert("Address added successfully!");
    } catch {
      alert("Failed to add address");
    }
  };

  const onPlaceOrder = async () => {
    if (!selectedAddressId) {
      alert("Please select an address before placing order");
      return;
    }

    const orderRequest = {
      userId,
      addressId: selectedAddressId,
      promoCode: promo.applied ? promo.applied.code : null,
      items: cart.items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
        price: i.price,
      })),
    };

    try {
      await dispatch(placeOrder(orderRequest)).unwrap();
      dispatch(clearCart());
      dispatch(clearPromo());
      navigate("/orders");
    } catch (e) {
      alert("Order failed: " + e.message);
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Checkout</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* LEFT SIDE */}
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Select Address</h3>

          {addressState.status === "loading" && <p>Loading addresses...</p>}
          {addressState.list.length === 0 && (
            <p className="text-gray-500 mb-4">No saved addresses yet.</p>
          )}

          <div className="grid gap-3 mb-6">
            {addressState.list.map((addr) => (
              <div
                key={addr.id}
                onClick={() => setSelectedAddressId(addr.id)}
                className={`border rounded-lg p-4 cursor-pointer ${
                  selectedAddressId === addr.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-blue-400"
                }`}
              >
                <p className="font-semibold text-gray-800">{addr.fullName}</p>
                <p className="text-gray-600 text-sm">
                  {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <p className="text-gray-500 text-sm">{addr.country}</p>
                <p className="text-gray-700 text-sm mt-1">📞 {addr.phone}</p>
              </div>
            ))}
          </div>

          {/* Add new address */}
          <h3 className="text-xl font-semibold mb-3 text-gray-700">Add New Address</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {[
              ["Full name", "fullName"],
              ["Phone", "phone"],
              ["Street", "street"],
              ["City", "city"],
              ["State", "state"],
              ["Pincode", "pincode"],
              ["Country", "country"],
            ].map(([label, key]) => (
              <input
                key={key}
                placeholder={label}
                value={newAddress[key]}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, [key]: e.target.value })
                }
                className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            ))}
          </div>
          <button
            onClick={onAddAddress}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Add Address
          </button>

          {/* Promo section */}
          <h3 className="text-xl font-semibold mt-6 mb-2 text-gray-700">
            Promo Code
          </h3>
          <div className="flex items-center gap-3 mb-3">
            <input
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Enter promo code"
              className="flex-1 border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            <button
              onClick={applyPromo}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Apply
            </button>
            <button
              onClick={() => {
                setPromoCode("");
                dispatch(clearPromo());
              }}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Clear
            </button>
          </div>

          {promo.applied && (
            <div className="text-green-600">
              ✅ Applied: <b>{promo.applied.code}</b> —{" "}
              {promo.applied.discountType === "PERCENTAGE"
                ? `${promo.applied.discountValue}% off`
                : `₹${promo.applied.discountValue} off`}
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Order Summary</h3>

          <div className="divide-y divide-gray-200 mb-4">
            {cart.items.map((i) => (
              <div
                key={i.productId}
                className="flex justify-between py-2 text-gray-700"
              >
                <span>
                  {i.title} ×{i.quantity}
                </span>
                <span>${(i.price * i.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-gray-700 font-medium mb-2">
            <span>Subtotal</span>
            <span>${cart.totalAmount.toFixed(2)}</span>
          </div>

          {promo.applied && (
            <div className="flex justify-between text-green-600 mb-2">
              <span>Discount ({promo.applied.discountType})</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-3">
            <span>Total</span>
            <span>${totalAfterDiscount.toFixed(2)}</span>
          </div>

          <button
            onClick={onPlaceOrder}
            className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
