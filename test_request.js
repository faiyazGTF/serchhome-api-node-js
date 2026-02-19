const axios = require('axios');

async function testLead() {
    try {
        const response = await axios.post('http://localhost:3000/api/leads', {
            name: "Test Node Lead",
            phone: "9876543210",
            email: "test@example.com",
            api_key: "d8a99eae9292eff24a6fea9b22dabe7f"
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        console.log('Response Status:', response.status);
        console.log('Response Data:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Test Failed:', error.response ? error.response.data : error.message);
    }
}

testLead();
