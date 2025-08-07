
const express = require('express');
const app = express();
const path = require('path');

// Middleware to restrict access by day/time
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
    return res.send('<h1>Sorry, the website is only available Monday to Friday, 9am - 5pm.</h1>');
  }
  next();
}

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static CSS file
app.use(express.static(path.join(__dirname, 'public')));

// Apply middleware to all routes
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
