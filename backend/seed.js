const mongoose = require('mongoose');
require('dotenv').config();
const Order = require('./models/Order');
const Dashboard = require('./models/Dashboard');

const sampleOrders = [
  {
    orderId: 'ORD-10082030',
    customerName: 'John French',
    email: 'john.french@email.com',
    product: 'Fiber Internet 1 Gbps',
    quantity: 1,
    unitPrice: 99.99,
    status: 'Delivered',
    createdBy: 'John Dollet',
    paymentMethod: 'Credit Card'
  },
  {
    orderId: 'ORD-10082031',
    customerName: 'Mary Smith',
    email: 'mary.smith@email.com',
    product: 'Fiber Internet 500 Mbps',
    quantity: 2,
    unitPrice: 79.99,
    status: 'Processing',
    createdBy: 'John Dollet',
    paymentMethod: 'PayPal'
  },
  {
    orderId: 'ORD-10082032',
    customerName: 'John Faward',
    email: 'john.faward@email.com',
    product: 'Fiber Internet 1 Gbps',
    quantity: 1,
    unitPrice: 99.99,
    status: 'Shipped',
    createdBy: 'John Dollet',
    paymentMethod: 'Credit Card'
  },
  {
    orderId: 'ORD-10082033',
    customerName: 'Emna Menten',
    email: 'emna.menten@email.com',
    product: 'Fiber Internet 100 Mbps',
    quantity: 3,
    unitPrice: 49.99,
    status: 'Pending',
    createdBy: 'John Dollet',
    paymentMethod: 'Bank Transfer'
  },
  {
    orderId: 'ORD-10082034',
    customerName: 'Salson Edward',
    email: 'salson.edward@email.com',
    product: 'Business Fiber 1 Gbps',
    quantity: 1,
    unitPrice: 199.99,
    status: 'Delivered',
    createdBy: 'John Dollet',
    paymentMethod: 'Credit Card'
  },
  {
    orderId: 'ORD-10082035',
    customerName: 'John Sterpet',
    email: 'john.sterpet@email.com',
    product: 'Fiber Internet 500 Mbps',
    quantity: 1,
    unitPrice: 79.99,
    status: 'Processing',
    createdBy: 'John Dollet',
    paymentMethod: 'PayPal'
  },
  {
    orderId: 'ORD-10082036',
    customerName: 'Alice Johnson',
    email: 'alice.j@email.com',
    product: 'Fiber Internet 1 Gbps',
    quantity: 2,
    unitPrice: 99.99,
    status: 'Delivered',
    createdBy: 'John Dollet',
    paymentMethod: 'Credit Card'
  },
  {
    orderId: 'ORD-10082037',
    customerName: 'Bob Williams',
    email: 'bob.w@email.com',
    product: 'DSL 50 Mbps',
    quantity: 1,
    unitPrice: 39.99,
    status: 'Cancelled',
    createdBy: 'John Dollet',
    paymentMethod: 'Cash'
  }
];

const sampleDashboard = {
  name: 'My Dashboard',
  description: 'Default dashboard with sample widgets',
  widgets: [],
  settings: {
    gridColumns: 12,
    gridRowHeight: 100,
    darkMode: false,
    autoSave: true
  },
  isActive: true
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Order.deleteMany({});
    await Dashboard.deleteMany({});
    
    console.log('Cleared existing data');
    
    // Calculate total amounts and insert orders
    const ordersWithTotals = sampleOrders.map(order => ({
      ...order,
      totalAmount: order.quantity * order.unitPrice
    }));
    
    const insertedOrders = await Order.insertMany(ordersWithTotals);
    console.log(`✅ Seeded ${insertedOrders.length} orders`);
    
    // Insert dashboard
    const insertedDashboard = await Dashboard.create(sampleDashboard);
    console.log('✅ Seeded dashboard with 0 widgets (empty, ready for configuration)');
    
    console.log('\n📊 Database seeded successfully!');
    console.log(`Orders: ${insertedOrders.length}`);
    console.log(`Dashboard: ${insertedDashboard.name}`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run seed function
seedDatabase();