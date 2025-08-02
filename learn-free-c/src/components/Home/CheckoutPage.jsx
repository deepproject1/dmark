// import React from 'react';
// import { useCart } from '../context/CartContext';

// const CheckoutPage = () => {
//   const { cart, cartTotal, clearCart } = useCart();

//   const handlePlaceOrder = () => {
//     // Here you would typically send the order to your backend
//     alert('Order placed successfully!');
//     clearCart();
//     window.location.href = '/order-confirmation';
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>
        
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Shipping Information */}
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-lg font-medium text-gray-900 mb-4">Shipping Information</h2>
//             <form className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
//                 <input
//                   type="text"
//                   className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//                 <input
//                   type="text"
//                   className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
//                   required
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
//                   <input
//                     type="text"
//                     className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
//                   <input
//                     type="text"
//                     className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
//                     required
//                   />
//                 </div>
//               </div>
//             </form>
//           </div>

//           {/* Order Summary */}
//           <div>
//             <div className="bg-white rounded-lg shadow-md p-6 mb-6">
//               <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
//               <div className="space-y-3">
//                 {cart.map((item) => (
//                   <div key={item._id} className="flex justify-between">
//                     <span className="text-gray-600">
//                       {item.productName} × {item.quantity}
//                     </span>
//                     <span className="font-medium">₹{(item.salePrice * item.quantity).toFixed(2)}</span>
//                   </div>
//                 ))}
//                 <div className="border-t pt-3">
//                   <div className="flex justify-between">
//                     <span className="text-gray-900 font-medium">Total</span>
//                     <span className="text-orange-500 font-bold">₹{cartTotal.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Payment Method */}
//             <div className="bg-white rounded-lg shadow-md p-6">
//               <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h2>
//               <div className="space-y-3">
//                 <label className="flex items-center space-x-3">
//                   <input type="radio" name="payment" className="h-4 w-4" defaultChecked />
//                   <span>Credit/Debit Card</span>
//                 </label>
//                 <label className="flex items-center space-x-3">
//                   <input type="radio" name="payment" className="h-4 w-4" />
//                   <span>PayPal</span>
//                 </label>
//                 <label className="flex items-center space-x-3">
//                   <input type="radio" name="payment" className="h-4 w-4" />
//                   <span>Cash on Delivery</span>
//                 </label>
//               </div>
//             </div>

//             {/* Place Order Button */}
//             <button
//               onClick={handlePlaceOrder}
//               className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-md font-medium mt-6 transition"
//             >
//               Place Order
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CheckoutPage;




const CheckoutPage = () => {
  return(
    <div>
       <h1>CheckoutPage</h1>
    </div>
  )}
export default CheckoutPage;