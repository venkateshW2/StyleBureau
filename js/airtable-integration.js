/**
 * Airtable Integration for Consultation Forms
 *
 * Field mappings based on actual Airtable table structure (from CSV exports)
 */

/**
 * Submit consultation form to Airtable
 * @param {string} formType - Type of form (bridal, virtual, shopping, etc.)
 * @param {object} formData - All form data collected
 */
async function submitConsultationToAirtable(formType, formData) {
    console.log(`🔍 Starting submission for ${formType}`);
    console.log(`📝 Raw form data received:`, formData);

    // Map form types to Airtable table names
    const tableMap = {
        'bridal': AIRTABLE_CONFIG.tables.bridal,
        'virtual': AIRTABLE_CONFIG.tables.virtual,
        'shopping': AIRTABLE_CONFIG.tables.shopping,
        'occasion': AIRTABLE_CONFIG.tables.occasion,
        'wardrobe': AIRTABLE_CONFIG.tables.wardrobe,
        'seasonal': AIRTABLE_CONFIG.tables.seasonal
    };

    const tableName = tableMap[formType];

    if (!tableName) {
        throw new Error(`Unknown form type: ${formType}`);
    }

    // Map the form fields to Airtable fields
    const mappedData = mapFormFields(formType, formData);

    // Special handling for fields that need conversion
    // Virtual Consultations: "Preferred Time" is a text field, not multiple select
    // Convert array of time preferences to comma-separated string
    if (formType === 'virtual' && mappedData['Preferred Time'] && Array.isArray(mappedData['Preferred Time'])) {
        mappedData['Preferred Time'] = mappedData['Preferred Time'].join(', ');
    }

    // Wardrobe Curation: Convert percentage strings to numbers (Schema lines 296-305)
    if (formType === 'wardrobe') {
        if (mappedData['Work %']) mappedData['Work %'] = parseFloat(mappedData['Work %']);
        if (mappedData['Casual %']) mappedData['Casual %'] = parseFloat(mappedData['Casual %']);
        if (mappedData['Active%']) mappedData['Active%'] = parseFloat(mappedData['Active%']);
        if (mappedData['Formal%']) mappedData['Formal%'] = parseFloat(mappedData['Formal%']);
    }

    console.log(`📋 Mapped data for ${formType}:`, mappedData);
    console.log(`📊 Number of fields mapped: ${Object.keys(mappedData).length}`);

    // Log array fields specifically
    Object.entries(mappedData).forEach(([key, value]) => {
        if (Array.isArray(value)) {
            console.log(`📦 Array field "${key}":`, value, `(length: ${value.length})`);
        }
    });

    // Send to Airtable
    try {
        const result = await sendToAirtable(tableName, mappedData);
        return result;
    } catch (error) {
        console.error('Error submitting to Airtable:', error);
        throw error;
    }
}

/**
 * Field mapping for each form type
 * Maps HTML form field names to Airtable field names
 * Based on actual CSV exports from Airtable
 */
const FIELD_MAPPINGS = {
    // Bridal Consultations CSV: Consultation ID,Client,Submission Date,Status,Bride Name,Groom Name,Email,Phone Number,Wedding Date,Wedding Location,Cultural Background,Budget Range,Bride Size,Groom Size,Wedding Theme,Style Preference,Special Requirements,Pintrest Links,Additional Info,Assigned To,Next Action
    bridal: {
        'brideName': 'Bride Name',
        'groomName': 'Groom Name',
        'email': 'Email',
        'contactNumber': 'Phone Number',
        'phone': 'Phone Number',
        'weddingDate': 'Wedding Date',
        'country': 'Wedding Location',
        'weddingLocation': 'Wedding Location',
        'culturalBackground': 'Cultural Background',
        'budgetRange': 'Budget Range',
        'budget': 'Budget Range',
        'brideDressSize': 'Bride Size',
        'brideSize': 'Bride Size',
        'groomSize': 'Groom Size',
        'weddingStyle': 'Wedding Theme',
        'weddingTheme': 'Wedding Theme',
        'overallVision': 'Style Preference',
        'stylePreference': 'Style Preference',
        'specialRequirements': 'Special Requirements',
        'religiousConsiderations': 'Special Requirements',
        'pinterestLinks': 'Pintrest Links',  // Note: Typo in Airtable field name
        'additionalInfo': 'Additional Info'
    },

    // Virtual Consultations - Based on Schema.yaml lines 420-516
    virtual: {
        'name': 'Name',
        'email': 'Email',
        'phone': 'Phone Number',
        'contactNumber': 'Phone Number',
        'location': 'Location',
        'city': 'Location',
        'timezone': 'Timezone',
        'consultationType': 'Consultation Type',
        'preferredDate': 'Preferred Date',
        'timePreference': 'Preferred Time',  // timePreference checkboxes -> Preferred Time text field
        'preferredTime': 'Preferred Time',
        'styleGoals': 'Style Goals',
        'helpNeeded': 'Style Goals',
        'age': 'Age Range',
        'gender': 'Gender',
        'budget': 'Budget Range ',  // Note: trailing space in Airtable (line 492)
        'budgetRange': 'Budget Range ',
        'challenges': 'Style Challenges',
        'styleChallenges': 'Style Challenges',
        'pinterestLinks': 'Pinterest Links',
        'inspiration': 'Pinterest Links',
        'additionalInfo': 'Additional Info'
        // Form fields NOT in Airtable (will be skipped):
        // styleNeeds, styleInspiration, height, size, bodyType, fitPreferences, shoppingBudget
    },

    // Personal Shopping CSV: Consultation ID,Clients,Submission Date,Select,Name,Email,Phone,City,Shopping Type,Shopping Needs,Specific Occasion,Shopping Goals,Style Preferences,Size,Body Type,Budget Range,Preferred Stores,Shopping Challenges,Additional Info,Assigned To,Next Action
    shopping: {
        'name': 'Name',
        'email': 'Email',
        'phone': 'Phone',
        'contactNumber': 'Phone',
        'city': 'City',
        'shoppingType': 'Shopping Type',
        'shoppingNeeds': 'Shopping Needs',
        'specificOccasion': 'Specific Occasion',
        'shoppingGoals': 'Shopping Goals',
        'stylePreferences': 'Style Preferences',
        'size': 'Size',
        'bodyType': 'Body Type',
        'budget': 'Budget Range',
        'budgetRange': 'Budget Range',
        'preferredStores': 'Preferred Stores',
        'shoppingChallenges': 'Shopping Challenges',
        'additionalInfo': 'Additional Info'
    },

    // Occasion Styling - Based on Schema.yaml lines 105-212
    occasion: {
        'name': 'Name',
        'email': 'Email',
        'phone': 'Phone',
        'contactNumber': 'Phone',
        'eventType': 'Event Type',
        'eventDate': 'Event Date',
        'eventLocation': 'Event Location',
        'dressCode': 'Dress Code',
        'styleVision': 'Style Vision',
        'stylingNeeds': 'Styling Needs',  // Multiple select - keep as array
        'size': 'Size',
        'budget': 'Budget Range',
        'budgetRange': 'Budget Range',
        'existingPieces': 'Existing Pieces',
        'timeline': 'Timeline',
        'additionalInfo': 'Additional Info'
        // Form fields NOT in Airtable (will be skipped):
        // city, country, eventTime, eventDescription, yourRole, gender, age, bodyType, colorPreferences, comfortConcerns, inspiration, consultationType
    },

    // Wardrobe Curation - Based on Schema.yaml lines 215-336
    wardrobe: {
        'name': 'Name',
        'email': 'Email',
        'phone': 'Phone',
        'contactNumber': 'Phone',
        'serviceType': 'Service Type',
        'challenges': 'Wardrobe Challenges',  // Multiple select - keep as array
        'wardrobeSize': 'Wardrobe Size',
        'lastDeclutter': 'Last Declutter',
        'goals': 'Curation Goals',  // Multiple select - keep as array
        'curationGoals': 'Curation Goals',
        'lifestyle': 'Lifestyle',
        'workPercent': 'Work %',
        'casualPercent': 'Casual %',
        'activePercent': 'Active%',  // Note: no space in Airtable (line 302)
        'formalPercent': 'Formal%',  // Note: no space in Airtable (line 305)
        'budget': 'Budget For New Pieces',
        'shoppingBudget': 'Budget For New Pieces',
        'timeline': 'Timeline',
        'additionalInfo': 'Additional Info'
        // Form fields NOT in Airtable (will be skipped):
        // city, country, currentState, styleGoals, gender, age, size, bodyType, colorPreferences, favoriteItems, unusedItems, inspiration, itemsToKeep, donation
    },

    // Seasonal Update - Based on Schema.yaml lines 520-639
    seasonal: {
        'name': 'Name',
        'email': 'Email',
        'phone': 'Phone',
        'contactNumber': 'Phone',
        'season': 'Season',
        'climate': 'Climate',
        'pieceTypes': 'Piece Types Needed',
        'pieceTypesNeeded': 'Piece Types Needed',
        'updateType': 'Update Type',
        'specificNeeds': 'Specific Needs',
        'lifestyle': 'Lifestyle Use',
        'lifestyleUse': 'Lifestyle Use',
        'size': 'Size',
        'budget': 'Budget Range',  // Note: NO trailing space in Seasonal (line 615)
        'budgetRange': 'Budget Range',
        'currentWardrobe': 'Current Wardrobe',
        'gapsToFill': 'Gaps to Fill',
        'timeline': 'Timeline',
        'additionalInfo': 'Additional Info'
        // Form fields NOT in Airtable (will be skipped):
        // country, city, gender, age, bodyType, colorPreferences, trendInterest, shoppingPreference, preferredStores, inspiration
    }
};

/**
 * Map form data using field mappings
 */
function mapFormFields(formType, formData) {
    const mapping = FIELD_MAPPINGS[formType];
    if (!mapping) {
        console.warn(`No mapping found for form type: ${formType}, using raw data`);
        return formData;
    }

    const mappedData = {};

    for (let [htmlField, value] of Object.entries(formData)) {
        // Skip empty values (but keep empty arrays - they're valid)
        if (value === '' || value === null || value === undefined) continue;

        // Skip empty arrays
        if (Array.isArray(value) && value.length === 0) continue;

        // Use mapping if exists, otherwise use original field name
        const airtableField = mapping[htmlField];

        if (airtableField) {
            mappedData[airtableField] = value;
        }
        // Silently skip fields not in mapping - they're not needed
    }

    return mappedData;
}
