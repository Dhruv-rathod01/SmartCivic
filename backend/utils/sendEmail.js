const sendEmail = async (email, subject, html) => {

    // Send request to Brevo using HTTPS API
    const response = await fetch(
        "https://api.brevo.com/v3/smtp/email",
        {
            method: "POST",

            // API authentication and content type
            headers: {
                "accept": "application/json",
                "content-type": "application/json",
                "api-key": process.env.BREVO_API_KEY
            },

            // Email details
            body: JSON.stringify({
                sender: {
                    name: "SmartCivic",
                    email: process.env.EMAIL_USER
                },
                to: [{ email: email }],
                subject: subject,
                htmlContent: html
            }),

            // Stop request if it takes over 15 seconds
            signal: AbortSignal.timeout(15000)
        }
    );

    // Check whether Brevo accepted the email
    if (!response.ok) {
        throw new Error(
            `Brevo email failed: ${response.status}`
        );
    }

    // Return Brevo response
    return await response.json();
};

module.exports = sendEmail;