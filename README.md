# Job Portal - Full-Stack Application

A modern job listing and search portal built with the MERN stack (MongoDB, Express, Node.js). This project features user authentication, job creation, and a dynamic search functionality.

## Features

- **User Authentication**: Secure Login and Registration using JWT (JSON Web Tokens) and Bcrypt for password hashing.
- **Job Listings**: View all available job opportunities in a clean, responsive card format.
- **Job Search**: Advanced filtering by keywords, location, and job types (Full-time, Part-time, Remote, etc.).
- **Post a Job**: Logged-in users can create new job listings.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Tech Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Auth**: JWT, BcryptJS

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB (Local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory and add:
   ```env
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

4. Run the application:
   ```bash
   # For production
   npm start

   # For development (requires nodemon)
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5000`.

## Project Structure

- `/models`: Mongoose schemas for User and Job.
- `/routes`: API endpoints for Auth and Jobs.
- `/controllers`: Logic for handling requests.
- `/middleware`: Authentication middleware (JWT verification).
- `/public`: Frontend static files (HTML, CSS, JS).
- `/config`: Database connection setup.
