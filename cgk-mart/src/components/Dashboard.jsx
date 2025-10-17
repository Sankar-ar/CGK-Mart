import React, { useState } from 'react';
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
  FaGem
} from 'react-icons/fa';

const Dashboard = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const categories = [
    { id: 'home', name: 'Home', icon: <FaHome />, path: '/dashboard' },
    { id: 'groceries', name: 'Groceries', icon: <FaUtensils />, path: '/products/groceries' },
    { id: 'clothes', name: 'Clothes', icon: <FaTshirt />, path: '/products/clothes' },
    { id: 'accessories', name: 'Accessories', icon: <FaGem />, path: '/products/accessories' }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Fresh Apples',
      price: 2.99,
      image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300',
      category: 'groceries',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Cotton T-Shirt',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300',
      category: 'clothes',
      rating: 4.2
    },
    {
      id: 3,
      name: 'Silver Necklace',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300',
      category: 'accessories',
      rating: 4.8
    },
    {
      id: 4,
      name: 'Organic Bananas',
      price: 1.99,
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
      category: 'groceries',
      rating: 4.3
    }
  ];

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
            <h1 className="mb-4">Welcome to CGK Mart!</h1>
            <p className="lead mb-5">Discover amazing products at great prices.</p>
            
            <div className="row">
              <div className="col-12">
                <h3 className="mb-4">Featured Products</h3>
                <div className="product-grid">
                  {featuredProducts.map(product => (
                    <div key={product.id} className="product-card fade-in">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="product-image"
                      />
                      <div className="product-info">
                        <h5 className="product-name">{product.name}</h5>
                        <div className="product-rating">
                          {'★'.repeat(Math.floor(product.rating))}
                          {'☆'.repeat(5 - Math.floor(product.rating))}
                          <span className="ms-2">({product.rating})</span>
                        </div>
                        <div className="product-price">${product.price}</div>
                        <Link 
                          to={`/products/${product.category}`}
                          className="btn btn-add-to-cart"
                        >
                          View Category
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;