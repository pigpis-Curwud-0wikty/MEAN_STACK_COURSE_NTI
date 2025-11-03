# Static Server Lab

## Assignment 1: Serving Static Files and Using the Path Module

This project demonstrates how to create an Express server that serves static files using the `express.static()` middleware and the `path` module.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

3. **Open your browser and visit:**
   - Main page: http://localhost:3000
   - Direct HTML access: http://localhost:3000/page.html
   - Image access: http://localhost:3000/image.jpg

## 📁 Project Structure

```
static-server-lab/
├── server.js          # Main Express server file
├── package.json       # Project dependencies and scripts
├── README.md         # This file
└── public/           # Static files directory
    ├── page.html     # Main HTML page
    └── image.jpg     # Sample image (add your own)
```

## 🔧 Features Implemented

✅ **Express.static() middleware** - Serves static files from the public directory
✅ **Path module usage** - Uses `path.join()` for cross-platform file path handling
✅ **Static file serving** - HTML, CSS, and images served automatically
✅ **Port 3000** - Server runs on the specified port
✅ **Beautiful UI** - Modern, responsive design with CSS styling

## 📝 Key Learning Points

1. **Static File Serving**: Using `express.static(path.join(__dirname, 'public'))` to serve files
2. **Path Module**: Using `path.join()` for platform-independent file paths
3. **Middleware**: Understanding how Express middleware works
4. **File Organization**: Separating static assets in a dedicated public folder

## 🎯 Assignment Requirements Met

- ✅ Used `express.static()` to serve the public folder
- ✅ Used the `path` module to join file paths
- ✅ Created HTML page with proper styling
- ✅ Server runs on port 3000
- ✅ Browser displays HTML, CSS, and image correctly

## 📸 Adding Your Own Image

To add your own image:
1. Place any image file in the `public/` folder
2. Name it `image.jpg` (or update the HTML to reference your filename)
3. The image will be automatically served at `http://localhost:3000/image.jpg`

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Path Module** - Node.js built-in module for file paths
- **HTML/CSS** - Frontend markup and styling
