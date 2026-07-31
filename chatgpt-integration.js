const axios = require('axios');
require('dotenv').config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4';

/**
 * Send a message to ChatGPT and get a response
 * @param {string} message - The message to send to ChatGPT
 * @returns {Promise<string>} - The response from ChatGPT
 */
async function chatWithGPT(message) {
  try {
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: OPENAI_MODEL,
        messages: [
          {
            role: 'user',
            content: message,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error communicating with ChatGPT:', error.message);
    throw error;
  }
}

/**
 * Analyze code with ChatGPT
 * @param {string} code - The code to analyze
 * @returns {Promise<string>} - ChatGPT's analysis
 */
async function analyzeCode(code) {
  const message = `Please analyze the following code and provide feedback on improvements, best practices, and potential issues:\n\n${code}`;
  return chatWithGPT(message);
}

/**
 * Generate code documentation
 * @param {string} code - The code to document
 * @returns {Promise<string>} - Generated documentation
 */
async function generateDocumentation(code) {
  const message = `Please generate comprehensive documentation for the following code:\n\n${code}`;
  return chatWithGPT(message);
}

module.exports = {
  chatWithGPT,
  analyzeCode,
  generateDocumentation,
};
