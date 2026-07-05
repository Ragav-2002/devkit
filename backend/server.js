const dnv = require("dotenv").config()
if (dnv.error) throw dnv.error

const express = require('express');
const app = express();

app.use(express.json());

// Sample route
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'ok'});
}); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});