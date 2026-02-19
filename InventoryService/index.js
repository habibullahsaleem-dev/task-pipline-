const express = require('express');
const app = express();
app.use(express.json());

// Sample inventory data
let inventory = [
  { id: 1, item: 'Laptop', quantity: 10 },
  { id: 2, item: 'Phone', quantity: 25 },
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get all inventory items
app.get('/inventory', (req, res) => {
  res.json(inventory);
});

// Add inventory item
app.post('/inventory', (req, res) => {
  const { id, item, quantity } = req.body;
  inventory.push({ id, item, quantity });
  res.status(201).json({ status: 'added', item });
});

// Start server (for local testing)
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`InventoryService running on port ${port}`);
  });
}

module.exports = app; // For testing


