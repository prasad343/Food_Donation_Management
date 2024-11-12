const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/user');
const Donation = require('../models/Donations');

const router = express.Router();

// Sign Up route
// Sign Up route
router.post('/signup', async (req, res) => {
  const { name, email, password, role, contact, gender, location } = req.body;
  try {
      // Hash the password before saving
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ name, email, password: hashedPassword, role, contact, gender, location });
      await newUser.save();
      
      // Send the newly created user data back in the response
      res.status(201).json({
          message: 'User registered successfully',
          user: { name: newUser.name, email: newUser.email, role: newUser.role, contact: newUser.contact, location: newUser.location, gender: newUser.gender }
      });
  } catch (error) {
      res.status(500).json({ message: 'Error creating user' });
  }
});

// Sign In route
router.post('/signin', async (req, res) => {
  const { email, password, role } = req.body;
  const adminCredentials = {
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  };
  try {
    if (role === 'admin') {
      console.log("admin role")
      // Check if the entered email and password match the static admin credentials
      if (email === adminCredentials.email && password === adminCredentials.password) {
        return res.status(200).json({
          message: 'Sign In successful',
          user: { name: 'Admin', email, role: 'admin' },
        });
      } else {
        return res.status(403).json({ message: 'Access denied: Insufficient role or incorrect credentials' });
      }
    }
    // Retrieve user without checking role first, to debug role mismatch
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== role) {
      return res.status(403).json({ message: 'Access denied: Insufficient role' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Sign In successful',
      user: { 
        name: user.name,
        email: user.email,
        role: user.role,
        contact: user.contact,
        location: user.location,
        gender: user.gender 
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error signing in' });
  }
});


//edit profile
// Express route for updating profile
router.put('/updateProfile', async (req, res) => {
  try {
    const { email, name, contact, location, gender } = req.body;

    // Find the user by email and update the details
    const updatedUser = await User.findOneAndUpdate(
      { email },  // Find by email
      { name, contact, location, gender },  // Fields to update
      { new: true }  // Return the updated user document
    );
    console.log(updatedUser)

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Send updated user data as response
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

//add donation
router.post('/donate', async (req, res) => {
  try {
      console.log(req.body); // Log incoming data
      const donation = new Donation(req.body);
      await donation.save();
      res.status(201).json({ message: 'Donation successfully recorded' });
  } catch (error) {
      console.error(error); // Log detailed error
      res.status(400).json({ error: 'Failed to save donation', details: error.message });
  }
});

//get all donations
router.get('/donations', async (req, res) => {
  const { email } = req.query; // Assume the email is passed as a query parameter
  try {
      const donations = await Donation.find({ email }); // Filter by email
      console.log(donations);

      res.status(200).json(donations);
  } catch (error) {
      res.status(500).json({ message: 'Error retrieving donations', error });
  }
});

//donations visible to admin
router.get('/adminDonations', async (req, res) => {
  try {
    const donations = await Donation.find();  // Retrieve all donations from the database
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch donations', error });
  }
});

//update status of donation by admin
router.put('/updateDonationStatus', async (req, res) => {
  const { id, status, assignedToEmail } = req.body;  // Include assignedToEmail in the request body

  try {
    const updatedDonation = await Donation.findByIdAndUpdate(
      id,
      { status, assignedToEmail },  // Update the assignedToEmail along with status
      { new: true }
    );

    if (!updatedDonation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.status(200).json(updatedDonation);
  } catch (error) {
    console.error('Error updating donation status:', error);
    res.status(500).json({ message: 'Failed to update donation status' });
  }
});
//get all delivery users in admin
router.get('/deliveryUsers', async (req, res) => {
  try {
    const deliveryUsers = await User.find({ role: 'delivery' });
    res.json(deliveryUsers);
  } catch (error) {
    console.error('Error fetching delivery users:', error);
    res.status(500).json({ message: 'Failed to fetch delivery users' });
  }
});

// Get all donations assigned to a particular delivery user
router.get('/deliveryOrders', async (req, res) => {
  const { email } = req.query; // Get the email from the query parameter
  
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    // Find donations where the 'assignedToEmail' matches the email from the session
    const donations = await Donation.find({ assignedToEmail: email });

    if (!donations.length) {
      return res.status(404).json({ message: 'No donations found for this delivery user' });
    }

    // Return the donations
    res.status(200).json(donations);
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({ message: 'Failed to fetch donations' });
  }
});

// DELETE route to delete a specific donation by its ID
// Assuming you have this route in your backend
router.delete('/donations/:id', async (req, res) => {
  const { id } = req.params; // Get the donation ID from the URL

  try {
    // Find the donation by ID and delete it
    const donation = await Donation.findByIdAndDelete(id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.status(200).json({ message: 'Donation deleted successfully' });
  } catch (error) {
    console.error('Error deleting donation:', error);
    res.status(500).json({ message: 'Failed to delete donation' });
  }
});

module.exports = router;
