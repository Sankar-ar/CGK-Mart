import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUser, 
  FaShoppingCart, 
  FaCog, 
  FaSignOutAlt, 
  FaBars,
  FaHome,
  FaUtensils,
  FaTshirt,
  FaGem,
  FaPlus,
  FaMinus,
  FaTrash
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const Cart = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cartItems, setCartItems] = useState([]);

  const categories = [
    { id: 'home', name: 'Home', icon: <FaHome />, path: '/dashboard' },
    { id: 'groceries', name: 'Groceries', icon: <FaUtensils />, path: '/products/groceries' },
    { id: 'clothes', name: 'Clothes', icon: <FaTshirt />, path: '/products/clothes' },
    { id: 'accessories', name: 'Accessories', icon: <FaGem />, path: '/products/accessories' }
  ];

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
  }, []);

  const updateQuantity = (id, change) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        if (newQuantity < 1) return item;
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    toast.info('Cart updated!');
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    toast.info('Item removed from cart');
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
    toast.info('Cart cleared!');
  };

  return (
    <div className="dashboard">
      {/* Top Navigation */}
      <nav className="navbar navbar-expand-lg top-nav">
        <div className="container-fluid">
          <button 
            className="sidebar-toggle me-3"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FaBars />
          </button>
          
          <Link className="navbar-brand nav-brand" to="/dashboard">
            CGK Mart
          </Link>
          
          <div className="navbar-nav ms-auto">
            <span className="user-welcome me-3">Welcome, {user?.name}!</span>
            <FaUser className="nav-icon" title="Account" />
            <Link to="/cart">
              <FaShoppingCart className="nav-icon" title="Cart" />
            </Link>
            <FaCog className="nav-icon" title="Settings" />
            <FaSignOutAlt 
              className="nav-icon" 
              title="Logout" 
              onClick={onLogout}
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
      </nav>

      <div className="d-flex">
        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`} style={{ width: '250px' }}>
          {categories.map(category => (
            <Link
              key={category.id}
              to={category.path}
              className="sidebar-item"
            >
              <span className="sidebar-icon">{category.icon}</span>
              {category.name}
            </Link>
          ))}
        </div>

        {/* Main Content */}
        <div className={`main-content ${sidebarOpen ? '' : 'expanded'}`} style={{ flex: 1 }}>
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1>Shopping Cart</h1>
              {cartItems.length > 0 && (
                <button 
                  className="btn btn-outline-danger"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              )}
            </div>
            
            {cartItems.length === 0 ? (
              <div className="text-center py-5">
                <FaShoppingCart size={64} className="text-muted mb-3" />
                <h3>Your cart is empty</h3>
                <p className="text-muted mb-4">Add some items to get started!</p>
                <Link to="/products/groceries" className="btn btn-primary btn-lg">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="row">
                <div className="col-lg-8">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item fade-in">
                      <div className="row align-items-center">
                        <div className="col-md-2">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="cart-item-image"
                          />
                        </div>
                        <div className="col-md-4">
                          <h5 className="product-name">{item.name}</h5>
                          <p className="text-muted small mb-0">{item.description}</p>
                          <div className="product-rating small mt-1">
                            {'★'.repeat(Math.floor(item.rating))}
                            {'☆'.repeat(5 - Math.floor(item.rating))}
                            <span className="ms-1">({item.rating})</span>
                          </div>
                        </div>
                        <div className="col-md-2">
                          <div className="product-price">${item.price}</div>
                        </div>
                        <div className="col-md-2">
                          <div className="quantity-control">
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, -1)}
                              disabled={item.quantity <= 1}
                            >
                              <FaMinus />
                            </button>
                            <span className="mx-3 fw-bold">{item.quantity}</span>
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <FaPlus />
                            </button>
                          </div>
                        </div>
                        <div className="col-md-2">
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="fw-bold text-primary">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <button 
                              className="btn btn-outline-danger btn-sm ms-3"
                              onClick={() => removeItem(item.id)}
                              title="Remove item"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="col-lg-4">
                  <div className="cart-summary p-4">
                    <h4 className="mb-4">Order Summary</h4>
                    <div className="d-flex justify-content-between mb-3">
                      <span>Items ({getTotalItems()}):</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-3">
                      <span>Shipping:</span>
                      <span>$5.99</span>
                    </div>
                    <div className="d-flex justify-content-between mb-3">
                      <span>Tax (8%):</span>
                      <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between mb-4 fw-bold fs-5">
                      <span>Total:</span>
                      <span className="text-primary">
                        ${(getTotalPrice() + 5.99 + (getTotalPrice() * 0.08)).toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="d-grid gap-2">
                      <Link 
                        to="/checkout" 
                        className="btn btn-primary py-3 fw-bold"
                      >
                        Proceed to Checkout
                      </Link>
                      <Link 
                        to="/products/groceries" 
                        className="btn btn-outline-primary"
                      >
                        Continue Shopping
                      </Link>
                    </div>
                    
                    <div className="mt-4 p-3 bg-light rounded">
                      <small className="text-muted">
                        <strong>Free shipping</strong> on orders over $50! 
                        You're ${(50 - getTotalPrice()).toFixed(2)} away.
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;