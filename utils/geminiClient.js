/**
 * Gemini API Client
 * Handles communication with Google's Gemini 2.0 Flash API
 */

/**
 * Generate a professional job application email using Gemini API
 * @param {string} jobTitle - The job title
 * @param {string} companyName - The company name
 * @param {string} recruiterEmail - The recruiter's email address
 * @returns {Promise<string>} - The generated email text
 */
export async function generateRecruiterEmail(jobTitle, companyName, recruiterEmail) {
  // Get API key from Chrome storage
  const result = await chrome.storage.sync.get(['apiKey']);
  const apiKey = result.apiKey;

  if (!apiKey) {
    throw new Error('API key not found. Please set it in the extension settings.');
  }

  // Construct the prompt as specified
  const prompt = `Generate a concise, professional job-application email for a role titled "${jobTitle}" at "${companyName}". 
Address it to the recruiter at ${recruiterEmail}. 
Tone: professional, confident, crisp. 
Mention that the resume is attached. 
Avoid exaggeration. Keep it short.

Return only the email body text, no subject line, no placeholders.`;

  try {
    // Call Gemini API - try 2.0 Flash first, fallback to 1.5 Flash
    const requestBody = {
      contents: [{
        parts: [{
          text: prompt
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 800,
      }
    };

    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    };

    // Try Gemini 2.0 Flash first
    let modelName = 'gemini-2.0-flash-exp';
    let response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
      requestOptions
    );

    // If 2.0 Flash fails, try 1.5 Flash as fallback
    if (!response.ok) {
      console.log('Gemini 2.0 Flash not available, trying 1.5 Flash...');
      modelName = 'gemini-1.5-flash';
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        requestOptions
      );
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `API error: ${response.status}`);
    }

    const result = await response.json();
    
    // Extract the generated text
    if (!result.candidates || !result.candidates[0] || !result.candidates[0].content) {
      throw new Error('Invalid response from API');
    }

    const generatedText = result.candidates[0].content.parts[0].text;
    
    // Clean up the text (remove markdown code blocks if present)
    let emailText = generatedText.trim();
    if (emailText.startsWith('```')) {
      emailText = emailText.replace(/```[\w]*\n?/g, '').replace(/```\n?/g, '').trim();
    }

    return emailText;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to generate email: ${error.message}`);
  }
}

