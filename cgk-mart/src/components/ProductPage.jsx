import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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
  FaStar
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const ProductPage = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [products, setProducts] = useState([]);
  const { category } = useParams();

  const categories = [
    { id: 'home', name: 'Home', icon: <FaHome />, path: '/dashboard' },
    { id: 'groceries', name: 'Groceries', icon: <FaUtensils />, path: '/products/groceries' },
    { id: 'clothes', name: 'Clothes', icon: <FaTshirt />, path: '/products/clothes' },
    { id: 'accessories', name: 'Accessories', icon: <FaGem />, path: '/products/accessories' }
  ];

  // Sample products data
  const allProducts = {
    groceries: [
      {
        id: 1,
        name: 'Fresh Organic Apples',
        price: 2.99,
        image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300',
        rating: 4.5,
        description: 'Fresh organic apples from local farms'
      },
      {
        id: 2,
        name: 'Organic Bananas',
        price: 1.99,
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
        rating: 4.3,
        description: 'Sweet organic bananas'
      },
      {
        id: 3,
        name: 'Whole Wheat Bread',
        price: 3.49,
        image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=300',
        rating: 4.2,
        description: 'Freshly baked whole wheat bread'
      },
      {
        id: 4,
        name: 'Organic Milk',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300',
        rating: 4.6,
        description: '1 gallon of organic milk'
      },
      {
        id: 5,
        name: 'Free Range Eggs',
        price: 5.49,
        image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300',
        rating: 4.7,
        description: 'Dozen free range eggs'
      },
      {
        id: 6,
        name: 'Fresh Carrots',
        price: 1.49,
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300',
        rating: 4.4,
        description: 'Fresh organic carrots'
      }
    ],
    clothes: [
      {
        id: 7,
        name: 'Cotton T-Shirt',
        price: 19.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300',
        rating: 4.2,
        description: 'Comfortable cotton t-shirt'
      },
      {
        id: 8,
        name: 'Denim Jeans',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300',
        rating: 4.5,
        description: 'Classic denim jeans'
      },
      {
        id: 9,
        name: 'Summer Dress',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300',
        rating: 4.8,
        description: 'Light summer dress'
      },
      {
        id: 10,
        name: 'Sports Jacket',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300',
        rating: 4.3,
        description: 'Waterproof sports jacket'
      },
      {
        id: 11,
        name: 'Casual Shorts',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1506629905607-e48b0e67d879?w=300',
        rating: 4.1,
        description: 'Comfortable casual shorts'
      },
      {
        id: 12,
        name: 'Wool Sweater',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300',
        rating: 4.6,
        description: 'Warm wool sweater'
      }
    ],
    accessories: [
      {
        id: 13,
        name: 'Silver Necklace',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300',
        rating: 4.8,
        description: 'Elegant silver necklace'
      },
      {
        id: 14,
        name: 'Leather Watch',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=300',
        rating: 4.7,
        description: 'Classic leather watch'
      },
      {
        id: 15,
        name: 'Sunglasses',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300',
        rating: 4.4,
        description: 'UV protection sunglasses'
      },
      {
        id: 16,
        name: 'Designer Handbag',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300',
        rating: 4.9,
        description: 'Luxury designer handbag'
      },
      {
        id: 17,
        name: 'Silver Bracelet',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300',
        rating: 4.5,
        description: 'Beautiful silver bracelet'
      },
      {
        id: 18,
        name: 'Baseball Cap',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1588850561407-751fc1d6f71a?w=300',
        rating: 4.2,
        description: 'Stylish baseball cap'
      }
    ]
  };

  useEffect(() => {
    setProducts(allProducts[category] || []);
  }, [category]);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    toast.success(`${product.name} added to cart!`);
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
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={cat.path}
              className={`sidebar-item ${category === cat.id ? 'active' : ''}`}
            >
              <span className="sidebar-icon">{cat.icon}</span>
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Main Content */}
        <div className={`main-content ${sidebarOpen ? '' : 'expanded'}`} style={{ flex: 1 }}>
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="text-capitalize">{category}</h1>
              <span className="badge bg-primary fs-6">{products.length} products</span>
            </div>
            
            <div className="product-grid">
              {products.map(product => (
                <div key={product.id} className="product-card fade-in">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h5 className="product-name">{product.name}</h5>
                    <p className="text-muted small mb-2">{product.description}</p>
                    <div className="product-rating mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i}
                          color={i < Math.floor(product.rating) ? '#ffa700' : '#d4d5d9'}
                          size={14}
                        />
                      ))}
                      <span className="ms-2">({product.rating})</span>
                    </div>
                    <div className="product-price">${product.price}</div>
                    <button 
                      className="btn btn-add-to-cart"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;