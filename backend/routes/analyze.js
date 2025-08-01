const express = require('express');
const router = express.Router();
const axios = require('axios');

// AI #1: Identifies the object in the image
async function identifyObject(imageBuffer) {
    try {
        const response = await axios.post(
            "https://api-inference.huggingface.co/models/google/vit-base-patch16-224",
            imageBuffer,
            {
                headers: { 
                    "Authorization": `Bearer ${process.env.HUGGING_FACE_TOKEN}`,
                    "Content-Type": "application/octet-stream"
                },
            }
        );
        return response.data[0].label.split(',')[0];
    } catch (error) {
        console.error("Error querying Hugging Face API:", error.response ? error.response.data : error.message);
        throw new Error("Failed to identify image.");
    }
}

// Simulated AI #2: Determines waste category from the item's name
async function getWasteCategory(itemName) {
    const lowerCaseItem = itemName.toLowerCase();
    
    const plasticKeywords = ['bottle', 'plastic', 'shaker'];
    const organicKeywords = ['banana', 'apple', 'food'];
    const ewasteKeywords = ['computer', 'keyboard', 'mouse', 'phone', 'electronic', 'loudspeaker', 'projector', 'watch'];
    const paperKeywords = ['paper', 'envelope', 'carton', 'letter', 'magazine', 'toilet tissue'];

    if (plasticKeywords.some(keyword => lowerCaseItem.includes(keyword))) {
        return "Plastic";
    }
    if (organicKeywords.some(keyword => lowerCaseItem.includes(keyword))) {
        return "Organic";
    }
    if (ewasteKeywords.some(keyword => lowerCaseItem.includes(keyword))) {
        return "E-Waste";
    }
    if (paperKeywords.some(keyword => lowerCaseItem.includes(keyword))) {
        return "Paper";
    }

    return "General Waste";
}

// The Main API Endpoint
router.post('/', async (req, res) => {
    try {
        const itemName = await identifyObject(req.body);
        const wasteCategory = await getWasteCategory(itemName);
        res.json({
            identifiedItem: itemName,
            wasteCategory: wasteCategory
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;