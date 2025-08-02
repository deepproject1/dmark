import { useState, useRef, useEffect } from "react";
import { FaUser, FaSearch, FaHeart, FaShoppingCart, FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import useAuth from "../Hooks/useAuth";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const { user, logOut } = useAuth();
  const { cartCount } = useCart();
  const dropdownRef = useRef(null);
  const currencyRef = useRef(null);

  const handleLogOut = () => {
    logOut()
      .then(() => console.log("You are logged out now"))
      .catch((error) => console.log(error));
    setDropdownOpen(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target)) {
        setCurrencyOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-amber-300 shadow sticky top-0 z-50">
      {/* Top info bar */}
      <div className="bg-cyan-950 text-white text-sm hidden md:block">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <span>+916296491136</span>
            </div>
            <div className="flex items-center">
              <span>email@email.com</span>
            </div>
            <div className="flex items-center">
              <span>Kolkata</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative" ref={currencyRef}>
              <button 
                onClick={() => setCurrencyOpen(!currencyOpen)}
                className="flex items-center focus:outline-none"
              >
                <span>INR</span>
                <FaChevronDown className="ml-1 text-xs" />
              </button>
              {currencyOpen && (
                <div className="absolute bg-white shadow-lg rounded mt-1 py-1 w-20 z-10 right-0">
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">INR</button>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">EUR</button>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">USD</button>
                </div>
              )}
            </div>
            
            <div className="relative">
              <Link to="/support" className="flex items-center">
                <span>Help & Support</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold">Electro</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-800 hover:text-blue-600 font-medium">Home</Link>
            <Link to="/shop" className="text-gray-800 hover:text-blue-600 font-medium">Shop</Link>
            <Link to="/products" className="text-gray-800 hover:text-blue-600 font-medium">Products</Link>
            <Link to="/categories" className="text-gray-800 hover:text-blue-600 font-medium">Categories</Link>
            <Link to="/blog" className="text-gray-800 hover:text-blue-600 font-medium">Blog</Link>
            <Link to="/contact" className="text-gray-800 hover:text-blue-600 font-medium">Contact</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4 md:space-x-6">
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-gray-800 hover:text-blue-600 focus:outline-none"
            >
              <FaSearch />
            </button>
            
            <Link to="/wishlist" className="text-gray-800 hover:text-blue-600 hidden md:block">
              <div className="flex items-center">
                <FaHeart />
                <span className="ml-1">Wishlist</span>
              </div>
            </Link>
            
            <Link to="/cart" className="text-gray-800 hover:text-blue-600 hidden md:block relative">
              <div className="flex items-center">
                <FaShoppingCart />
                <span className="ml-1">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>

            {/* Mobile icons */}
            <Link to="/wishlist" className="text-gray-800 hover:text-blue-600 md:hidden">
              <FaHeart />
            </Link>
            
            <Link to="/cart" className="text-gray-800 hover:text-blue-600 md:hidden relative">
              <FaShoppingCart />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User login/logout */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-gray-800 hover:text-blue-600 focus:outline-none"
                >
                  <img
                    src={user.photoURL || "https://via.placeholder.com/30"}
                    alt={user.displayName || "User"}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="hidden md:inline">{user.displayName || "User"}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                    <div className="py-2">
                      <Link 
                        to="/profile" 
                        className="block px-4 py-2 text-gray-800 hover:bg-blue-100" 
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Profile
                      </Link>
                      <Link 
                        to="/orders" 
                        className="block px-4 py-2 text-gray-800 hover:bg-blue-100" 
                        onClick={() => setDropdownOpen(false)}
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={handleLogOut}
                        className="w-full text-left px-4 py-2 text-gray-800 hover:bg-blue-100"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="text-gray-800 hover:text-blue-600">
                <div className="flex items-center">
                  <FaUser />
                  <span className="ml-1 hidden md:inline">Login</span>
                </div>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Search bar (shown when search icon clicked) */}
        {searchOpen && (
          <div className="py-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full py-2 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-3 top-2 text-gray-500 hover:text-blue-600">
                <FaSearch />
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white py-2 border-t">
          <Link to="/" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/shop" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/products" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Products</Link>
          <Link to="/categories" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Categories</Link>
          <Link to="/blog" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link to="/contact" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsOpen(false)}>Contact</Link>
          
          <div className="border-t mt-2 pt-2">
            {user ? (
              <div className="px-4 py-2">
                <div className="flex items-center space-x-3">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={user.photoURL || "https://via.placeholder.com/40"}
                    alt={user.displayName || "User"}
                  />
                  <span>{user.displayName || "User"}</span>
                </div>
                <div className="mt-2 space-y-1">
                  <Link 
                    to="/profile" 
                    className="block py-1 text-gray-800 hover:bg-gray-100 px-2 rounded"
                    onClick={() => setIsOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link 
                    to="/orders" 
                    className="block py-1 text-gray-800 hover:bg-gray-100 px-2 rounded"
                    onClick={() => setIsOpen(false)}
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={() => {
                      handleLogOut();
                      setIsOpen(false);
                    }}
                    className="w-full text-left py-1 text-gray-800 hover:bg-gray-100 px-2 rounded"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="block px-4 py-2 text-gray-800 hover:bg-gray-100" 
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;