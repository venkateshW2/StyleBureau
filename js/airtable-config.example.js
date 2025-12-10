/**
 * Airtable Configuration Template
 *
 * IMPORTANT:
 * 1. Copy this file to 'airtable-config.js'
 * 2. Fill in your actual Airtable credentials
 * 3. Never commit airtable-config.js to GitHub
 */

const AIRTABLE_CONFIG = {
    // Your Airtable Personal Access Token (starts with "pat...")
    // Get from: https://airtable.com/create/tokens
    token: 'YOUR_AIRTABLE_TOKEN_HERE',

    // Your Base ID (starts with "app...")
    // Get from: https://airtable.com/api (select your base)
    baseId: 'YOUR_BASE_ID_HERE',

    // Table names (must match exactly as they appear in Airtable)
    tables: {
        clients: 'Clients',
        bridal: 'Bridal Consultations',
        virtual: 'Virtual Consultations',
        shopping: 'Personal Shopping',
        occasion: 'Occasion Styling',
        wardrobe: 'Wardrobe Curation',
        seasonal: 'Seasonal Update'
    },

    // Airtable API endpoint
    apiUrl: 'https://api.airtable.com/v0'
};

/**
 * Function to send data to Airtable
 * @param {string} tableName - Name of the table to send data to
 * @param {object} data - Form data to send
 * @returns {Promise} - Response from Airtable
 */
async function sendToAirtable(tableName, data) {
    const url = `${AIRTABLE_CONFIG.apiUrl}/${AIRTABLE_CONFIG.baseId}/${tableName}`;

    console.log('📤 Sending to Airtable:', {
        url,
        tableName,
        data
    });

    // Log each field's type and value
    console.log('🔍 Field details:');
    Object.entries(data).forEach(([key, value]) => {
        console.log(`  ${key}: ${typeof value} = ${Array.isArray(value) ? JSON.stringify(value) : value}`);
    });

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${AIRTABLE_CONFIG.token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                records: [
                    {
                        fields: data
                    }
                ]
            })
        });

        if (!response.ok) {
            const error = await response.json();
            console.error('❌ Airtable API Error Response:', error);
            const errorMessage = error.error?.message || error.message || JSON.stringify(error);
            throw new Error(`Airtable API error: ${errorMessage}`);
        }

        const result = await response.json();
        console.log('✅ Successfully sent to Airtable:', result);
        return result;

    } catch (error) {
        console.error('❌ Error sending to Airtable:', error);
        throw error;
    }
}

/**
 * Helper function to format form data for Airtable
 * Converts FormData or form object to Airtable-friendly format
 */
function formatFormDataForAirtable(formData) {
    const data = {};

    // If it's a FormData object, convert to regular object
    if (formData instanceof FormData) {
        for (let [key, value] of formData.entries()) {
            // Handle checkboxes and multi-select
            if (data[key]) {
                // If key already exists, make it an array
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }
    } else {
        // It's already an object
        Object.assign(data, formData);
    }

    return data;
}
