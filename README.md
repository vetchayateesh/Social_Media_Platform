
# Social Media Platform (MERN + Realtime + Cloudinary + CI/CD)

A production-oriented social media web application built with the MERN stack and upgraded with real-time notifications, secure media uploads, testing, containerization, and CI/CD automation.

## 1. Project Overview

This platform supports:
- user registration and login with JWT authentication
- profile management and social graph (follow/unfollow)
- post creation and timeline feed
- like/unlike interactions
- image/video uploads via Cloudinary
- real-time notifications using Socket.io
- security hardening middleware for API protection
- automated unit/integration/component testing
- Dockerized deployment and GitHub Actions pipeline

## 2. Key Features

### Authentication and Authorization
- JWT-based auth for protected routes
- protected write operations for post/user/upload endpoints
- token verification middleware in backend

### Realtime
- Socket.io integration for online user session mapping
- live notifications for:
	- new follow events
	- post like events

### Media Uploads
- `multer` memory upload processing
- Cloudinary upload stream for images and videos
- MIME validation and upload size limits

### Security
- `helmet` for secure HTTP headers
- rate limiting on auth endpoints
- `express-mongo-sanitize` against NoSQL injection
- `hpp` to prevent HTTP parameter pollution
- `xss-clean` input sanitization
- strict CORS origin handling
- compression for faster responses

### Quality and Delivery
- backend tests with Vitest + Supertest
- frontend tests with React Testing Library
- Dockerfiles for frontend and backend
- Docker Compose for local container orchestration
- GitHub Actions workflow for CI/CD

## 3. Technology Stack

### Frontend
- React 18
- Redux + Redux Thunk
- React Router v6
- Axios
- Material UI + Mantine
- Socket.io Client
- React Helmet Async (SEO)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt
- Socket.io
- Cloudinary + Multer
- Security middleware: helmet, rate-limit, sanitize, hpp, xss-clean

### DevOps and Testing
- Vitest + Supertest (backend)
- Jest/RTL (frontend via react-scripts)
- Docker / Docker Compose
- GitHub Actions

## 4. Detailed Project Structure

```text
.
├─ .github/
│  └─ workflows/
│     └─ ci-cd.yml                       # CI pipeline: install, test, build, docker build
├─ backend/
│  ├─ .env                               # local runtime environment variables
│  ├─ .env.example                       # backend env template
│  ├─ .gitignore
│  ├─ app.js                             # express app + global middleware + route mounting
│  ├─ index.js                           # server bootstrap + MongoDB + Socket.io init
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ vitest.config.js
│  ├─ config/
│  │  └─ cloudinary.js                   # Cloudinary client configuration
│  ├─ Controllers/
│  │  ├─ AuthController.js               # register/login logic
│  │  ├─ PostController.js               # CRUD, likes, timeline aggregation
│  │  └─ UserController.js               # profile update, follow/unfollow, user fetch
│  ├─ Middleware/
│  │  └─ authMiddleWare.js               # JWT validation middleware
│  ├─ Models/
│  │  ├─ postModel.js                    # Post schema/model
│  │  └─ userModel.js                    # User schema/model
│  ├─ public/
│  │  └─ images/                         # legacy local image storage and default assets
│  ├─ Routes/
│  │  ├─ AuthRoute.js                    # /auth routes
│  │  ├─ PostRoute.js                    # /post routes
│  │  ├─ UploadRoute.js                  # /upload route (Cloudinary)
│  │  └─ UserRoute.js                    # /user routes
│  ├─ Services/
│  │  └─ socketService.js                # socket handlers and notification emit helper
│  └─ tests/
│     ├─ authMiddleware.test.js          # middleware unit test
│     └─ health.test.js                  # health endpoint integration test
├─ docker/
│  ├─ docker-compose.yml                 # multi-service local container stack
│  ├─ Dockerfile.backend                 # backend image
│  └─ Dockerfile.frontend                # frontend build + nginx serving
├─ frontend/
│  ├─ .env.example                       # frontend env template
│  ├─ .gitignore
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ README.md
│  ├─ public/
│  │  ├─ index.html
│  │  ├─ manifest.json
│  │  ├─ robots.txt
│  │  └─ favicons.ico
│  └─ src/
│     ├─ App.js                          # app routes + top-level SEO metadata
│     ├─ App.css
│     ├─ App.test.js
│     ├─ index.js                        # React entry + Router + Redux + HelmetProvider
│     ├─ reportWebVitals.js
│     ├─ setupTests.js                   # test setup and axios mock
│     ├─ actions/
│     │  ├─ AuthAction.js
│     │  ├─ PostAction.js
│     │  ├─ UploadAction.js
│     │  └─ UserAction.js
│     ├─ api/
│     │  ├─ AuthRequest.js
│     │  ├─ PostRequest.js
│     │  ├─ UploadRequest.js
│     │  └─ UserRequest.js
│     ├─ Components/
│     │  ├─ Data/                        # static mock data arrays
│     │  ├─ FollowersCard/
│     │  ├─ InfoCard/
│     │  ├─ LogoSearch/
│     │  ├─ Post/
│     │  ├─ Posts/
│     │  ├─ PostShare/
│     │  ├─ PostSide/
│     │  ├─ ProfileCard/
│     │  ├─ ProfileModal/
│     │  ├─ ProfilePageLeft/
│     │  ├─ profileSide/
│     │  ├─ RightSide/                   # includes realtime notifications UI
│     │  ├─ ShareModal/
│     │  ├─ TrendCard/
│     │  └─ UserFollow/
│     ├─ Img/                            # static frontend assets/icons/media
│     ├─ Pages/
│     │  ├─ auth/
│     │  ├─ home/
│     │  └─ profile/
│     ├─ reducers/
│     │  ├─ authReducer.js
│     │  ├─ index.js
│     │  └─ postReducer.js
│     ├─ services/
│     │  └─ socket.js                    # frontend socket singleton
│     ├─ store/
│     │  └─ ReduxStore.js
│     └─ __tests__/
│        └─ Post.test.js
├─ portfolio-website/
│  └─ README.md                          # placeholder for portfolio integration
├─ resume/
│  └─ README.md                          # placeholder for CV/resume files
├─ tests/
│  └─ TESTING_STRATEGY.md                # overall testing roadmap
├─ package.json                          # root scripts (dev/test/build/install)
├─ package-lock.json
└─ README.md
```

## 5. Environment Configuration

### Backend (`backend/.env`)

```env
PORT=4000
MONGO_DB=mongodb://127.0.0.1:27017/social_media
JWT_KEY=replace_with_a_strong_secret
CLIENT_ORIGINS=http://localhost:3000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (`frontend/.env`)

```env
REACT_APP_PUBLIC_FOLDER=http://localhost:4000/images/
REACT_APP_API_URL=http://localhost:4000
REACT_APP_SOCKET_URL=http://localhost:4000
```

## 6. API Modules and Realtime Events

### Core route prefixes
- `/auth` for register/login
- `/user` for profile and follow graph
- `/post` for posts, likes, timeline
- `/upload` for media upload to Cloudinary

### Socket events
- `user:online` sent by client after login/session load
- `notification:new` emitted by backend on follow/like actions

## 7. Running the Project

### Install dependencies

```bash
npm --prefix backend install
npm --prefix frontend install
npm install
```

### Start development mode (both apps)

```bash
npm run dev
```

Default URLs:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`
- Health check: `http://localhost:4000/health`

## 8. Testing

### Run all tests

```bash
npm test
```

### Run backend tests only

```bash
npm --prefix backend test
```

### Run frontend tests only

```bash
npm --prefix frontend test -- --watchAll=false
```

## 9. Docker

From project root:

```bash
docker compose -f docker/docker-compose.yml up --build
```

## 10. CI/CD Pipeline

GitHub Actions workflow: `.github/workflows/ci-cd.yml`

Pipeline steps:
1. checkout source
2. install frontend and backend dependencies
3. run backend tests
4. run frontend tests
5. build frontend
6. build Docker images

## 11. Security and Performance Notes

- Auth routes are rate-limited
- JWT is required for protected mutations
- Inputs are sanitized against NoSQL/XSS attacks
- CORS is origin-controlled with credentials support
- Compression is enabled to reduce payload sizes
- Frontend includes base SEO metadata via Helmet

## 12. Future Improvements

- persistent notifications collection with read/unread state
- end-to-end testing with Playwright in `tests/e2e`
- refresh-token authentication flow
- media optimization and CDN caching policies
- production observability (logs, tracing, metrics)
