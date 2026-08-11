# User Blog API

A REST API built with Node.js, Express, MongoDB, and Mongoose.

## How to Run

### 1. Clone the repository

```bash
git clone <repository-url>
cd USER-BLOG
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the project root:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 4. Start the server

```bash
npm run dev
```

The server will start and be ready to receive requests.

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* bcrypt
* JSON Web Token (JWT)
* Express Validator
