# 🛒 ShopZone E-Commerce Store - NestJS Request Lifecycle Architecture
**Full Stack Web Development (FSWD) — Lab 09**

A complete full-stack e-commerce application combining the **ShopZone** responsive frontend with a complete **NestJS Request Lifecycle** backend implementation.

---

## 📐 Complete NestJS Request Flow Architecture

Every HTTP request entering the NestJS application passes through an 8-stage architectural lifecycle:

```
[ Incoming HTTP Request ]
          │
          ▼
   1. MIDDLEWARE
      └── RequestLoggerMiddleware (requestId generation, request logging, execution timing)
          │
          ▼
   2. GUARDS
      └── AuthGuard & RolesGuard (verifies Bearer token, protects admin & checkout routes)
          │
          ▼
   3. INTERCEPTORS (Pre-Controller)
      └── LoggingInterceptor (records execution start, method metadata)
          │
          ▼
   4. PIPES
      └── ValidationPipe & ParseIdPipe (validates DTO schemas, transforms URL parameters)
          │
          ▼
   5. CONTROLLERS
      └── ProductsController, OrdersController, AuthController, ReviewsController
          │
          ▼
   6. SERVICES
      └── Business logic, inventory management, price calculations, authentication
          │
          ▼
   7. INTERCEPTORS (Post-Controller)
      └── TransformInterceptor & LoggingInterceptor (standardizes JSON envelope, records latency)
          │
          ▼
   8. EXCEPTION FILTERS (Global Error Handling)
      └── HttpExceptionFilter (catches any 400, 401, 403, 404, 500 error & returns clean JSON)
          │
          ▼
[ Outgoing HTTP Response ]
```

---

## 📂 Project Structure

```
lab_09_fswd/
├── public/                               # ShopZone Responsive Frontend
│   ├── index.html                        # ShopZone Store + Live Request Lifecycle Inspector
│   ├── style.css                         # Dark theme Bootstrap custom styling
│   └── app.js                            # Frontend API integration & visual pipeline tracer
├── src/                                  # NestJS Backend Application
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts # Custom @CurrentUser() param decorator
│   │   │   └── roles.decorator.ts        # Role-based @Roles('admin') decorator
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts  # [Stage 8] Global Exception Filter
│   │   ├── guards/
│   │   │   ├── auth.guard.ts             # [Stage 2] Bearer JWT Auth Guard
│   │   │   └── roles.guard.ts            # [Stage 2] Role Authorization Guard
│   │   ├── interceptors/
│   │   │   ├── logging.interceptor.ts    # [Stage 3 & 7] Execution timer interceptor
│   │   │   └── transform.interceptor.ts  # [Stage 7] Response transformation interceptor
│   │   ├── middleware/
│   │   │   └── request-logger.middleware.ts # [Stage 1] Global request logger & Request-ID
│   │   └── pipes/
│   │       ├── parse-id.pipe.ts          # [Stage 4] Custom numeric ID validation pipe
│   │       └── sanitize.pipe.ts          # [Stage 4] Input string trimmer pipe
│   ├── modules/
│   │   ├── auth/                         # Authentication (Login, Register, Profile)
│   │   ├── orders/                       # Cart & Checkout (Order validation & creation)
│   │   ├── products/                     # Product catalog & inventory
│   │   ├── reviews/                      # Customer reviews
│   │   └── request-flow/                 # Live pipeline simulator & educational demo
│   ├── app.module.ts                     # Root module registering all providers & middleware
│   └── main.ts                           # Application entry point with global ValidationPipe
├── nest-cli.json
├── package.json
├── tsconfig.json
└── test-server.js                        # Automated 8-stage verification test suite
```

---

## 🚀 How to Run the Application

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v24)
- **npm**: v9+

### 2. Install Dependencies
```bash
npm install
```

### 3. Build the Application
```bash
npm run build
```

### 4. Start the Server
```bash
# Development mode (with auto-restart on changes)
npm run start:dev

# Or Production mode
npm start
```

### 5. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```
The ShopZone e-commerce store with the embedded **Live Request Lifecycle Inspector** will be displayed.

---

## 🧪 Interactive Request Flow Demonstrations in the UI

At the top of the ShopZone homepage, a **Live Request Lifecycle Inspector** allows you to test each stage in real time:

1. **▶ Test Full Pipeline**: Sends a valid request passing through **Middleware ➔ Guard ➔ Interceptor ➔ Pipe ➔ Controller ➔ Service ➔ Interceptor**.
2. **🛡 Test Guard (401)**: Omits authentication token; AuthGuard halts execution and routes to ExceptionFilter.
3. **🔍 Test Pipe (400)**: Sends invalid payload (< 5 chars); ValidationPipe rejects before reaching Controller.
4. **💥 Test Filter (500)**: Triggers an unhandled Service exception; caught and formatted by HttpExceptionFilter.

---

## 📡 API Endpoints Reference

### Products
- `GET /api/products` — Retrieve products list (supports `?search=...`)
- `GET /api/products/:id` — Retrieve product by ID (validated by `ParseIdPipe`)
- `POST /api/products` — Add product (protected by `AuthGuard` & `RolesGuard('admin')`)

### Cart & Orders
- `POST /api/orders` — Place order (validated by nested `CreateOrderDto` schema)
- `GET /api/orders/secure-history` — Order history (protected by `AuthGuard`)

### Authentication
- `POST /api/auth/register` — Create user account (`RegisterDto`)
- `POST /api/auth/login` — Sign in and receive token (`LoginDto`)
- `GET /api/auth/profile` — Fetch authenticated profile (`AuthGuard` + `@CurrentUser()`)

### Reviews
- `GET /api/reviews` — Retrieve customer reviews
- `POST /api/reviews` — Add review (`CreateReviewDto`)

---

## 🧪 Automated Testing
To run the automated request lifecycle test suite against the backend:
```bash
npm run test:flow
```
