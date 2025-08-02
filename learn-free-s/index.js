require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const crypto = require('crypto');
const Razorpay = require('razorpay');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.xpan68v.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// MongoDB Client
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    // Database collections
    const productCollection = client.db("ecommerceDB").collection("products");
    const orderCollection = client.db("ecommerceDB").collection("orders");
    const userCollection = client.db("ecommerceDB").collection("users");

    // --------------------------
    // PRODUCT MANAGEMENT ROUTES
    // --------------------------

    // Create a new product
    app.post('/products', async (req, res) => {
      try {
        const productData = {
          ...req.body,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        const result = await productCollection.insertOne(productData);
        
        res.status(201).json({
          success: true,
          message: 'Product created successfully',
          productId: result.insertedId
        });
      } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({
          success: false,
          message: 'Failed to create product'
        });
      }
    });

    // Get all products
    app.get('/products', async (req, res) => {
      try {
        const products = await productCollection.find({}).toArray();
        res.status(200).json({
          success: true,
          data: products
        });
      } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({
          success: false,
          message: 'Failed to fetch products'
        });
      }
    });

    // Get single product by ID
    app.get('/products/:id', async (req, res) => {
      try {
        const product = await productCollection.findOne({
          _id: new ObjectId(req.params.id)
        });
        
        if (!product) {
          return res.status(404).json({
            success: false,
            message: 'Product not found'
          });
        }
        
        res.status(200).json({
          success: true,
          data: product
        });
      } catch (error) {
        console.error("Error fetching product:", error);
        res.status(500).json({
          success: false,
          message: 'Failed to fetch product'
        });
      }
    });

    // Update product
    app.put('/products/:id', async (req, res) => {
      try {
        const result = await productCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: { ...req.body, updatedAt: new Date().toISOString() } }
        );
        
        if (result.matchedCount === 0) {
          return res.status(404).json({
            success: false,
            message: 'Product not found'
          });
        }
        
        res.status(200).json({
          success: true,
          message: 'Product updated successfully'
        });
      } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({
          success: false,
          message: 'Failed to update product'
        });
      }
    });

    // Delete product
    app.delete('/products/:id', async (req, res) => {
      try {
        const result = await productCollection.deleteOne({
          _id: new ObjectId(req.params.id)
        });
        
        if (result.deletedCount === 0) {
          return res.status(404).json({
            success: false,
            message: 'Product not found'
          });
        }
        
        res.status(200).json({
          success: true,
          message: 'Product deleted successfully'
        });
      } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({
          success: false,
          message: 'Failed to delete product'
        });
      }
    });

    // --------------------------
    // ORDER MANAGEMENT ROUTES
    // --------------------------

    // Create a Razorpay order
    app.post('/create-order', async (req, res) => {
      try {
        const options = {
          amount: req.body.amount * 100, // amount in paise
          currency: 'INR',
          receipt: crypto.randomBytes(10).toString('hex')
        };

        razorpay.orders.create(options, (error, order) => {
          if (error) {
            console.error('Razorpay error:', error);
            return res.status(500).json({ error: error.message });
          }
          res.status(200).json(order);
        });
      } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({ error: 'Failed to create order' });
      }
    });

    // Verify payment and save order
    app.post('/verify-payment', async (req, res) => {
      try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        
        const expectedSignature = crypto
          .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
          .update(body.toString())
          .digest('hex');

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
          // Save to database
          await orderCollection.insertOne({
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
            signature: razorpay_signature,
            products: req.body.products,
            amount: req.body.amount,
            userId: req.body.userId,
            createdAt: new Date().toISOString(),
            status: 'completed'
          });

          return res.status(200).json({ 
            success: true,
            message: 'Payment verified and order saved'
          });
        } else {
          return res.status(400).json({ 
            success: false,
            message: 'Payment verification failed'
          });
        }
      } catch (error) {
        console.error('Payment verification error:', error);
        res.status(500).json({ 
          success: false,
          message: 'Payment verification failed'
        });
      }
    });

    // Get user orders
    app.get('/orders/:userId', async (req, res) => {
      try {
        const orders = await orderCollection.find({
          userId: req.params.userId
        }).toArray();

        res.status(200).json({
          success: true,
          data: orders
        });
      } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({
          success: false,
          message: 'Failed to fetch orders'
        });
      }
    });

    // --------------------------
    // USER MANAGEMENT ROUTES
    // --------------------------

    // Save user data
    app.post('/users', async (req, res) => {
      try {
        const user = req.body;
        const result = await userCollection.insertOne(user);
        res.status(201).json({
          success: true,
          userId: result.insertedId
        });
      } catch (error) {
        console.error('Error saving user:', error);
        res.status(500).json({
          success: false,
          message: 'Failed to save user data'
        });
      }
    });

    // Get user data
    app.get('/users/:email', async (req, res) => {
      try {
        const user = await userCollection.findOne({
          email: req.params.email
        });

        if (!user) {
          return res.status(404).json({
            success: false,
            message: 'User not found'
          });
        }

        res.status(200).json({
          success: true,
          data: user
        });
      } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({
          success: false,
          message: 'Failed to fetch user data'
        });
      }
    });

    // Test route
    app.get('/', (req, res) => {
      res.send('E-commerce API is running...');
    });

    console.log("✅ All routes registered successfully");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  }
}

run().catch(console.dir);

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});