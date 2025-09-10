# Migration Plan TODO List

## Phase 1: Project Structure and Setup
- [x] Refine project structure: Create src/components, src/hooks, src/services, src/utils folders
- [x] Install additional dependencies: react-router-dom, firebase, @mui/material, @emotion/react, @emotion/styled
- [x] Update src/App.js to include new contexts and routing
- [x] Ensure Firebase config is properly set up

## Phase 2: Authentication and Routing
- [x] Enhance AuthContext with login/logout/signup functions
- [x] Update AppRouter.js to include all routes: /loader, /login, /signup, /home, /menu/:category, /cart, /payment, /accept, /password-reset
- [x] Implement PrivateRoute for protected routes
- [x] Enhance LoginPage and SignupPage with form validation and error handling
- [x] Implement PasswordResetPage

## Phase 3: Core UI Components
- [x] Create Loader component to match Flutter's loader.dart
- [x] Update HomePage to display welcome message, banner, and category grid
- [x] Create reusable components: CategoryCard, MenuItem, CartItem, etc.
- [x] Implement responsive design with CSS media queries

## Phase 4: Menu and Cart Functionality
- [x] Update MenuPage with category-based filtering, veg/non-veg toggles, add-to-cart
- [x] Create CartContext for cart state management
- [x] Update CartPage with quantity controls, total calculation, checkout
- [x] Integrate Firestore for real-time cart and menu data

## Phase 5: Payment and Order Flow
- [x] Update PaymentPage with delivery options and payment methods
- [x] Create AcceptPage for order confirmation
- [x] Implement order placement and confirmation logic

## Phase 6: Backend Preparation
- [x] Create src/services/api.js for future Node.js API calls
- [x] Identify Firebase-dependent features for migration
- [x] Plan Node.js routes: /api/auth, /api/menu, /api/cart, /api/orders

### Planned Node.js API Routes:

#### Authentication Routes (/api/auth):
- POST /api/auth/login - User login with email/password
- POST /api/auth/signup - User registration
- POST /api/auth/logout - User logout
- POST /api/auth/reset-password - Password reset request
- POST /api/auth/verify-token - JWT token verification
- GET /api/auth/me - Get current user profile

#### Menu Routes (/api/menu):
- GET /api/menu - Get all menu items (with optional category filter)
- GET /api/menu/:id - Get specific menu item
- POST /api/menu - Add new menu item (admin only)
- PUT /api/menu/:id - Update menu item (admin only)
- DELETE /api/menu/:id - Delete menu item (admin only)
- GET /api/menu/categories - Get all categories

#### Cart Routes (/api/cart):
- GET /api/cart - Get user's cart items
- POST /api/cart - Add item to cart
- PUT /api/cart/:itemId - Update cart item quantity
- DELETE /api/cart/:itemId - Remove item from cart
- DELETE /api/cart - Clear entire cart

#### Order Routes (/api/orders):
- GET /api/orders - Get user's order history
- GET /api/orders/:id - Get specific order details
- POST /api/orders - Place new order
- PUT /api/orders/:id/status - Update order status (admin/kitchen)
- GET /api/orders/admin - Get all orders (admin only)

#### User Routes (/api/users):
- GET /api/users/profile - Get user profile
- PUT /api/users/profile - Update user profile
- GET /api/users/orders - Get user's orders (alternative to /api/orders)

### Backend Tech Stack Recommendation:
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcrypt for password hashing
- **Real-time**: Socket.io for order status updates
- **Validation**: Joi or express-validator
- **File Upload**: Multer for menu item images
- **CORS**: cors middleware
- **Security**: Helmet, rate limiting

### Firebase-Dependent Features Identified:
- **Authentication**: Firebase Auth for login, signup, logout, password reset
- **User Management**: User profiles stored in Firestore (Users collection)
- **Menu Data**: Menu items stored in Firestore (Menu collection) with categories
- **Cart Management**: User-specific cart items in Firestore (Users/{userId}/cart subcollection)
- **Order Management**: Orders stored in Firestore (orders collection)
- **Real-time Updates**: Firestore listeners for cart and menu changes
- **Notifications**: Firebase Cloud Messaging for order updates (if implemented)

### Migration Strategy:
- Replace Firebase Auth with JWT-based authentication
- Use MongoDB/PostgreSQL for data storage instead of Firestore
- Implement RESTful API endpoints for all CRUD operations
- Use WebSockets (Socket.io) for real-time features if needed
- Migrate user data, menu data, and existing orders during transition

## Phase 7: Testing and Deployment
- [ ] Add unit tests with Jest and React Testing Library
- [ ] Test each component and page individually
- [ ] Implement accessibility features
- [ ] Deploy to web hosting service (Vercel/Netlify)

## Notes
- Populate Firestore with menu data for categories like "Breakfast"
- Handle platform differences: mobile MediaQuery vs web CSS responsive design
- Ensure Firebase Auth and Firestore persistence work on web
