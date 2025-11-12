// import React, { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { fetchOrdersByUser } from './ordersSlice'

// export default function Orders() {
//   const dispatch = useDispatch()
//   const orders = useSelector((s) => s.orders.list)
//   const status = useSelector((s) => s.orders.status)

//   useEffect(() => {
//     dispatch(fetchOrdersByUser(1))
//   }, [dispatch])

//   if (status === 'loading') {
//     return (
//       <div className="flex justify-center items-center h-64 text-gray-600 text-lg">
//         Loading orders...
//       </div>
//     )
//   }

//   return (
//     <div className="container mx-auto px-4 py-10 bg-white min-h-screen">
//       <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">
//         My Orders
//       </h2>

//       {orders.length === 0 ? (
//         <div className="text-center text-gray-500 text-lg mt-10">
//           No orders yet 😔
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {orders.map((o) => (
//             <div
//               key={o.id}
//               className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 bg-white hover:bg-gray-50"
//             >
//               <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-gray-100 pb-3 mb-3">
//                 <div>
//                   <p className="text-sm text-gray-500">
//                     <strong className="text-gray-800">Order ID:</strong> {o.id}
//                   </p>
//                   <p className="text-sm text-gray-500">
//                     <strong className="text-gray-800">Placed:</strong>{' '}
//                     {new Date(o.orderDate).toLocaleString()}
//                   </p>
//                 </div>
//                 <span
//                   className={`mt-2 md:mt-0 px-3 py-1 text-sm font-semibold rounded-full ${
//                     o.status === 'DELIVERED'
//                       ? 'bg-green-100 text-green-700'
//                       : o.status === 'PENDING'
//                       ? 'bg-yellow-100 text-yellow-700'
//                       : o.status === 'CANCELLED'
//                       ? 'bg-red-100 text-red-700'
//                       : 'bg-gray-100 text-gray-700'
//                   }`}
//                 >
//                   {o.status}
//                 </span>
//               </div>

//               <div className="grid sm:grid-cols-2 gap-3 text-gray-700 text-sm">
//                 <p>
//                   <strong className="text-gray-800">Total:</strong>{' '}
//                   ${o.totalAmountAfterDiscount ?? o.totalAmount}
//                 </p>
//                 <p>
//                   <strong className="text-gray-800">Promo:</strong>{' '}
//                   {o.promoCode || '-'}
//                 </p>
//                 <p className="sm:col-span-2">
//                   <strong className="text-gray-800">Address:</strong>{' '}
//                   {o.address ? (
//                     <span className="text-gray-600">
//                       {o.address.fullName}, {o.address.street}, {o.address.city},{' '}
//                       {o.address.state} - {o.address.pincode}, {o.address.country}
//                     </span>
//                   ) : (
//                     '-'
//                   )}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }







// src/features/orders/Orders.js
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchOrdersByUser, cancelOrder } from './ordersSlice'

export default function Orders() {
  const dispatch = useDispatch()
  const orders = useSelector((s) => s.orders.list)
  const status = useSelector((s) => s.orders.status)
  const error = useSelector((s) => s.orders.error)

  useEffect(() => {
    dispatch(fetchOrdersByUser(1)) // userId = 1 for now
  }, [dispatch])

  const handleCancel = async (orderId) => {
    const confirmed = window.confirm('Are you sure you want to cancel this order?')
    if (!confirmed) return
    await dispatch(cancelOrder(orderId))
  }

  if (status === 'loading') {
    return (
      <div className="flex justify-center items-center h-64 text-gray-600 text-lg">
        Loading orders...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center text-red-600 font-medium mt-10">
        Error: {error}
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-10 bg-white min-h-screen mt-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <div className="text-center text-gray-500 text-lg mt-10">
          No orders yet 😔
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 bg-white hover:bg-gray-50"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-gray-100 pb-3 mb-3">
                <div>
                  <p className="text-sm text-gray-500">
                    <strong className="text-gray-800">Order ID:</strong> {o.id}
                  </p>
                  <p className="text-sm text-gray-500">
                    <strong className="text-gray-800">Placed:</strong>{' '}
                    {new Date(o.orderDate).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`mt-2 md:mt-0 px-3 py-1 text-sm font-semibold rounded-full ${
                    o.status === 'DELIVERED'
                      ? 'bg-green-100 text-green-700'
                      : o.status === 'PLACED'
                      ? 'bg-yellow-100 text-yellow-700'
                      : o.status === 'CANCELLED'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {o.status}
                </span>
              </div>

              {/* Order details */}
              <div className="grid sm:grid-cols-2 gap-3 text-gray-700 text-sm">
                <p>
                  <strong className="text-gray-800">Total:</strong>{' '}
                  ${o.totalAmountAfterDiscount ?? o.totalAmount}
                </p>
                <p>
                  <strong className="text-gray-800">Promo:</strong>{' '}
                  {o.promoCode || '-'}
                </p>
                <p className="sm:col-span-2">
                  <strong className="text-gray-800">Address:</strong>{' '}
                  {o.address ? (
                    <span className="text-gray-600">
                      {o.address.fullName}, {o.address.street}, {o.address.city},{' '}
                      {o.address.state} - {o.address.pincode}, {o.address.country}
                    </span>
                  ) : (
                    '-'
                  )}
                </p>
              </div>

              {/* ✅ Cancel Button */}
              {o.status === 'PLACED' && (
                <button
                  onClick={() => handleCancel(o.id)}
                  className="mt-4 px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-md hover:bg-red-700 transition-colors"
                >
                  Cancel Order
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
