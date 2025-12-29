
/**
 * Official Airbnb API Service (Draft)
 * 
 * Note: Airbnb's API uses OAuth2 and specific endpoints for partner integrations.
 * This service provides a wrapper around the messaging endpoints.
 */

const AIRBNB_API_BASE = 'https://api.airbnb.com/v2'; // Standard v2 endpoint

export async function sendAirbnbMessage(threadId: string, content: string) {
    const apiKey = process.env.AIRBNB_API_KEY;
    const apiSecret = process.env.AIRBNB_API_SECRET;

    if (!apiKey || !apiSecret) {
        throw new Error('AIRBNB_API_KEY or AIRBNB_API_SECRET is not defined in environment variables');
    }

    // Airbnb typically uses the 'X-Airbnb-API-Key' or 'Authorization: Bearer' 
    // depending on the specific partnership agreement/v2/v3 access.
    const response = await fetch(`${AIRBNB_API_BASE}/messages`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Airbnb-API-Key': apiKey,
            // 'Authorization': `Bearer ${process.env.AIRBNB_ACCESS_TOKEN}`, // Often required for OAuth
        },
        body: JSON.stringify({
            thread_id: threadId,
            content: content,
            // type: 'message'
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error('Airbnb API Error:', errorData);
        throw new Error(errorData?.error?.message || 'Failed to send message to Airbnb');
    }

    const data = await response.json();
    return data;
}

/**
 * Fetch thread details to get guest context
 */
export async function getAirbnbThread(threadId: string) {
    const apiKey = process.env.AIRBNB_API_KEY;
    const response = await fetch(`${AIRBNB_API_BASE}/threads/${threadId}`, {
        method: 'GET',
        headers: {
            'X-Airbnb-API-Key': apiKey!,
        }
    });

    if (!response.ok) return null;
    return await response.json();
}
