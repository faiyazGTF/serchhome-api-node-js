const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();
const app = express();
const PORT = process.env.SEARCH_HOMES_PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post('/api/leads', async (req, res) => {
    const { name, phone, email, cityName, ip, api_key } = req.body;
    let validator = {};
    let error = false;

    if (!name) {
        validator['name_fields'] = 'Name is required';
        error = true;
    }

    if (!api_key) {
        validator['project_fields'] = 'Please select project';
        error = true;
    }

    if (!phone) {
        validator['phone_fields'] = 'phone is required';
        error = true;
    }

    if (error) {
        return res.status(401).json({
            status: 401,
            message: 'validation',
            errors: validator
        });
    }

    const API_KEY = api_key;
    let location = cityName || '';
    if (ip) {
        location += `  -${ip}`;
    }
    location += ' - /PW';

    const ApiURL = "https://www.searchhomesindia.in/superadmin/myapicontainer/v2/api/googleads_leads";

    const postBody = {
        name: name,
        email: email || '',
        number: phone,
        location: location
    };

    const headers = {
        "API-Key": API_KEY,
        "Content-Type": "application/json"
    };

    try {
        const response = await axios.post(ApiURL, postBody, {
            headers: headers,
            timeout: 30000
        });

        res.status(200).json({
            status: 200,
            message: 'Form Submitted Successfully',
            response: response.data,
            post: req.body
        });
    } catch (err) {
        console.error('API Error:', err.response ? err.response.data : err.message);
        res.status(403).json({
            status: 403,
            message: 'something went wrong',
            error: err.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
