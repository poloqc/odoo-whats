// 1. Import the express module
const express = require("express"); 

// 2. Initialize the Express application instance
const app = express(); 

// 3. Define the port number
const PORT = 3000; 

// 4. Create a basic route for the homepage (GET request)
app.get("/", (req, res) => {
    res.send("Hello World! Your Node.js server is running.");
});

// 5. Start the server and listen for requests
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});