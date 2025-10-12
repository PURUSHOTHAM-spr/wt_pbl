// contactController.js

const Contact = require('../models/Contact'); // Import the Contact model

/**
 * Controller function to handle the POST request for contact form submission.
 */
const submitContactForm = async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const contact = new Contact({ name, email, message });
        await contact.save();

        res.status(200).json({ 
            success: true, 
            message: 'Contact form submitted and saved successfully!' 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to save contact form. Please try again later.' 
        });
    }
};

// You MUST export an object with a property named EXACTLY 'submitContactForm'
module.exports = {
    submitContactForm, // This is the function that the router will import
};