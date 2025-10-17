// import React, { useState } from 'react';
// import { FaGoogle, FaEye, FaEyeSlash, FaShoppingBag } from 'react-icons/fa';
// import { toast } from 'react-toastify';

// const Login = ({ onLogin }) => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const validatePassword = (password) => {
//     const minLength = 8;
//     const hasUpperCase = /[A-Z]/.test(password);
//     const hasLowerCase = /[a-z]/.test(password);
//     const hasNumbers = /\d/.test(password);
//     const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
//     return password.length >= minLength && 
//            hasUpperCase && 
//            hasLowerCase && 
//            hasNumbers && 
//            hasSpecialChar;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     // Simulate API call
//     setTimeout(() => {
//       if (!validatePassword(formData.password)) {
//         toast.error('Password must be at least 8 characters with uppercase, lowercase, number, and special character');
//         setIsLoading(false);
//         return;
//       }

//       if (formData.email && formData.password) {
//         onLogin({
//           name: formData.email.split('@')[0],
//           email: formData.email
//         });
//       } else {
//         toast.error('Please fill in all fields');
//       }
//       setIsLoading(false);
//     }, 1000);
//   };

//   const handleGoogleLogin = () => {
//     toast.info('Google Sign In would be implemented here');
//     // In a real app, this would integrate with Google OAuth
//   };

//   const handleForgotPassword = () => {
//     toast.info('Password reset link would be sent to your email');
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card fade-in">
//         <div className="login-header">
//           <div className="brand-logo">
//             <FaShoppingBag className="me-2" />
//             CGK Mart
//           </div>
//           <div className="brand-tagline">Your One-Stop Shopping Destination</div>
//         </div>
        
//         <form className="login-form" onSubmit={handleSubmit}>
//           <div className="form-group">
//             <input
//               type="email"
//               className="form-control"
//               placeholder="Email Address"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <input
//               type={showPassword ? "text" : "password"}
//               className="form-control"
//               placeholder="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//             <button
//               type="button"
//               className="password-toggle"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? <FaEyeSlash /> : <FaEye />}
//             </button>
//           </div>
          
//           <button 
//             type="submit" 
//             className="btn btn-login"
//             disabled={isLoading}
//           >
//             {isLoading ? 'Signing In...' : 'Sign In'}
//           </button>
          
//           <div className="text-center my-3">OR</div>
          
//           <button 
//             type="button" 
//             className="btn btn-login google-login"
//             onClick={handleGoogleLogin}
//           >
//             <FaGoogle className="me-2" />
//             Continue with Google
//           </button>
          
//           <div className="login-links">
//             <a 
//               href="#forgot" 
//               className="forgot-password"
//               onClick={handleForgotPassword}
//             >
//               Forgot Password?
//             </a>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;





import React, { useState } from 'react';
import { FaGoogle, FaEye, FaEyeSlash, FaShoppingBag, FaUserPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true); // Toggle between login and signup
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return password.length >= minLength && 
           hasUpperCase && 
           hasLowerCase && 
           hasNumbers && 
           hasSpecialChar;
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return { strength: 0, text: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    const strengthMap = {
      1: { text: 'Very Weak', color: '#ff4d4f' },
      2: { text: 'Weak', color: '#ff7a45' },
      3: { text: 'Fair', color: '#ffa940' },
      4: { text: 'Good', color: '#73d13d' },
      5: { text: 'Strong', color: '#52c41a' }
    };

    return { strength, ...strengthMap[strength] };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (!isLogin) {
        // Signup validation
        if (!formData.name.trim()) {
          toast.error('Please enter your name');
          setIsLoading(false);
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match');
          setIsLoading(false);
          return;
        }
      }

      if (!validatePassword(formData.password)) {
        toast.error('Password must be at least 8 characters with uppercase, lowercase, number, and special character');
        setIsLoading(false);
        return;
      }

      if (formData.email && formData.password) {
        onLogin({
          name: isLogin ? formData.email.split('@')[0] : formData.name,
          email: formData.email
        });
        
        if (!isLogin) {
          toast.success('Account created successfully!');
        }
      } else {
        toast.error('Please fill in all required fields');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    toast.info('Google Sign In would be implemented here');
    // In a real app, this would integrate with Google OAuth
  };

  const handleForgotPassword = () => {
    toast.info('Password reset link would be sent to your email');
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="login-container">
      <div className="login-card fade-in">
        <div className="login-header">
          <div className="brand-logo">
            <FaShoppingBag className="me-2" />
            CGK Mart
          </div>
          <div className="brand-tagline">Your One-Stop Shopping Destination</div>
        </div>
        
        <div className="form-toggle">
          <button 
            className={`toggle-btn ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Sign In
          </button>
          <button 
            className={`toggle-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Create Account
          </button>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
            </div>
          )}
          
          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            
            {!isLogin && formData.password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className="strength-fill"
                    style={{
                      width: `${(passwordStrength.strength / 5) * 100}%`,
                      backgroundColor: passwordStrength.color
                    }}
                  ></div>
                </div>
                <small style={{ color: passwordStrength.color }}>
                  {passwordStrength.text}
                </small>
              </div>
            )}
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="form-control"
                placeholder="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required={!isLogin}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          )}
          
          <button 
            type="submit" 
            className="btn btn-login"
            disabled={isLoading}
          >
            {isLoading ? (
              'Please Wait...'
            ) : isLogin ? (
              'Sign In'
            ) : (
              <>
                <FaUserPlus className="me-2" />
                Create Account
              </>
            )}
          </button>
          
          <div className="text-center my-3">OR</div>
          
          <button 
            type="button" 
            className="btn btn-login google-login"
            onClick={handleGoogleLogin}
          >
            <FaGoogle className="me-2" />
            Continue with Google
          </button>
          
          {isLogin && (
            <div className="login-links">
              <a 
                href="#forgot" 
                className="forgot-password"
                onClick={handleForgotPassword}
              >
                Forgot Password?
              </a>
            </div>
          )}
        </form>

        <div className="toggle-section">
          <p className="text-center mb-0">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button" 
              className="toggle-link"
              onClick={toggleMode}
            >
              {isLogin ? 'Create New Account' : 'Sign In'}
            </button>
          </p>
        </div>

        {!isLogin && (
          <div className="terms-section">
            <small className="text-muted text-center d-block">
              By creating an account, you agree to our{' '}
              <a href="#terms" className="text-primary">Terms of Service</a> and{' '}
              <a href="#privacy" className="text-primary">Privacy Policy</a>
            </small>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;