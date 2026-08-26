const express = require('express');
const healthRouter = require('./routes/health');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Musty' });
});

app.use('/health', healthRouter);

// Export app for testing
module.exports = app;

// Start server if run directly
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Musty listening on port ${port}`);
  });
}
