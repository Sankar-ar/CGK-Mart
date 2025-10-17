import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  FaCreditCard,
  FaMobile,
  FaMoneyBillWave,
  FaGoogle,
  FaWallet,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const Checkout = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [orderProcessing, setOrderProcessing] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { id: 'home', name: 'Home', icon: <FaHome />, path: '/dashboard' },
    { id: 'groceries', name: 'Groceries', icon: <FaUtensils />, path: '/products/groceries' },
    { id: 'clothes', name: 'Clothes', icon: <FaTshirt />, path: '/products/clothes' },
    { id: 'accessories', name: 'Accessories', icon: <FaGem />, path: '/products/accessories' }
  ];

  const paymentMethods = [
    { 
      id: 'upi', 
      name: 'UPI', 
      icon: <FaMobile />, 
      color: '#007bff',
      description: 'Instant UPI Payment'
    },
    { 
      id: 'cod', 
      name: 'Cash on Delivery', 
      icon: <FaMoneyBillWave />, 
      color: '#28a745',
      description: 'Pay when you receive'
    },
    { 
      id: 'phonepay', 
      name: 'PhonePe', 
      icon: <FaWallet />, 
      color: '#5f259f',
      description: 'Pay via PhonePe'
    },
    { 
      id: 'gpay', 
      name: 'Google Pay', 
      icon: <FaGoogle />, 
      color: '#4285f4',
      description: 'Pay with Google Pay'
    },
    { 
      id: 'card', 
      name: 'Credit/Debit Card', 
      icon: <FaCreditCard />, 
      color: '#ff6b6b',
      description: 'Secure card payment'
    }
  ];

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
    
    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      navigate('/products/groceries');
    }
  }, [navigate]);

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handlePayment = async () => {
    if (!selectedPayment) {
      toast.error('Please select a payment method');
      return;
    }

    setOrderProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      toast.success('🎉 Order placed successfully!');
      localStorage.removeItem('cart');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    }, 2000);
  };

  const getPaymentIcon = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method ? method.icon : <FaCreditCard />;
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
          
          <span className="navbar-brand nav-brand">CGK Mart</span>
          
          <div className="navbar-nav ms-auto">
            <span className="user-welcome me-3">Welcome, {user?.name}!</span>
            <FaUser className="nav-icon" title="Account" />
            <FaShoppingCart className="nav-icon" title="Cart" />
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
            <span
              key={category.id}
              className="sidebar-item"
            >
              <span className="sidebar-icon">{category.icon}</span>
              {category.name}
            </span>
          ))}
        </div>

        {/* Main Content */}
        <div className={`main-content ${sidebarOpen ? '' : 'expanded'}`} style={{ flex: 1 }}>
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="checkout-progress mb-5">
                  <div className="d-flex justify-content-center">
                    <div className="progress-step active">
                      <FaCheckCircle className="me-2" />
                      Cart
                    </div>
                    <div className="progress-step active">
                      <FaCheckCircle className="me-2" />
                      Checkout
                    </div>
                    <div className="progress-step">
                      <FaCheckCircle className="me-2" />
                      Payment
                    </div>
                    <div className="progress-step">
                      <FaCheckCircle className="me-2" />
                      Complete
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-8">
                {/* Shipping Information */}
                <div className="card mb-4">
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Shipping Information</h5>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">First Name</label>
                        <input type="text" className="form-control" placeholder="John" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Last Name</label>
                        <input type="text" className="form-control" placeholder="Doe" />
                      </div>
                      <div className="col-12 mb-3">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" placeholder="123 Main St" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">City</label>
                        <input type="text" className="form-control" placeholder="New York" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">ZIP Code</label>
                        <input type="text" className="form-control" placeholder="10001" />
                      </div>
                      <div className="col-12 mb-3">
                        <label className="form-label">Phone</label>
                        <input type="tel" className="form-control" placeholder="+1 (555) 123-4567" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="card mb-4">
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Payment Method</h5>
                  </div>
                  <div className="card-body">
                    <div className="payment-methods">
                      {paymentMethods.map(method => (
                        <div
                          key={method.id}
                          className={`payment-method ${selectedPayment === method.id ? 'active' : ''}`}
                          onClick={() => setSelectedPayment(method.id)}
                        >
                          <div className="payment-icon" style={{ color: method.color }}>
                            {method.icon}
                          </div>
                          <div className="payment-info">
                            <div className="payment-name">{method.name}</div>
                            <div className="payment-description">{method.description}</div>
                          </div>
                          <div className="payment-check">
                            {selectedPayment === method.id && (
                              <FaCheckCircle className="text-success" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedPayment && (
                      <div className="mt-4 p-3 bg-light rounded">
                        <div className="d-flex align-items-center">
                          <FaShieldAlt className="text-success me-2" />
                          <small className="text-muted">
                            Your payment is secure and encrypted
                          </small>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="col-lg-4">
                {/* Order Summary */}
                <div className="card sticky-top" style={{ top: '100px' }}>
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Order Summary</h5>
                  </div>
                  <div className="card-body">
                    <div className="order-items mb-3">
                      {cartItems.slice(0, 3).map(item => (
                        <div key={item.id} className="d-flex align-items-center mb-2">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="order-item-image"
                          />
                          <div className="flex-grow-1 ms-2">
                            <div className="small fw-bold">{item.name}</div>
                            <div className="small text-muted">
                              Qty: {item.quantity} × ${item.price}
                            </div>
                          </div>
                          <div className="small fw-bold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                      {cartItems.length > 3 && (
                        <div className="text-center small text-muted">
                          +{cartItems.length - 3} more items
                        </div>
                      )}
                    </div>

                    <hr />
                    
                    <div className="d-flex justify-content-between mb-2">
                      <span>Subtotal ({getTotalItems()} items):</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Shipping:</span>
                      <span>$5.99</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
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

                    <button 
                      className="btn btn-primary w-100 py-3 fw-bold"
                      onClick={handlePayment}
                      disabled={orderProcessing || !selectedPayment}
                    >
                      {orderProcessing ? (
                        <>
                          <div className="spinner-border spinner-border-sm me-2" role="status">
                            <span className="visually-hidden">Processing...</span>
                          </div>
                          Processing Order...
                        </>
                      ) : (
                        `Pay $${(getTotalPrice() + 5.99 + (getTotalPrice() * 0.08)).toFixed(2)}`
                      )}
                    </button>

                    <div className="text-center mt-3">
                      <small className="text-muted">
                        By completing your purchase, you agree to our Terms of Service
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;