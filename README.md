# Sunperia ChatGPT Integration

This repository contains a ChatGPT integration setup for the Sunperia project.

## Features

- 🤖 Chat with ChatGPT API
- 📝 Code analysis capabilities
- 📖 Automatic documentation generation
- 🔐 Secure API key management
- 🚀 Easy to integrate into your project

## Setup Instructions

### 1. Get Your OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in to your account
3. Generate a new API key
4. Copy the API key (you won't be able to see it again)

### 2. Configure Environment Variables

1. Clone this repository
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and paste your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
   OPENAI_MODEL=gpt-4
   ```

### 3. Install Dependencies

```bash
npm install
```

## Usage

### Basic Chat

```javascript
const { chatWithGPT } = require('./chatgpt-integration');

(async () => {
  const response = await chatWithGPT('Hello, how can you help me?');
  console.log(response);
})();
```

### Code Analysis

```javascript
const { analyzeCode } = require('./chatgpt-integration');

const myCode = `
function add(a, b) {
  return a + b;
}
`;

(async () => {
  const analysis = await analyzeCode(myCode);
  console.log(analysis);
})();
```

### Generate Documentation

```javascript
const { generateDocumentation } = require('./chatgpt-integration');

const myCode = `
function multiply(x, y) {
  return x * y;
}
`;

(async () => {
  const docs = await generateDocumentation(myCode);
  console.log(docs);
})();
```

## GitHub Secrets Setup (for CI/CD)

To use this in GitHub Actions, add your API key as a secret:

1. Go to your repository settings
2. Navigate to **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Name: `OPENAI_API_KEY`
5. Value: Paste your OpenAI API key
6. Click **Add secret**

## Example: Using in GitHub Actions

Create `.github/workflows/chatgpt-analysis.yml`:

```yaml
name: Code Analysis with ChatGPT

on: [pull_request]

jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
        run: node analyze-pr.js
```

## Security

- ⚠️ **Never commit your `.env` file** - it's already in `.gitignore`
- ⚠️ **Keep your API key secret** - treat it like a password
- ⚠️ **Use GitHub Secrets** for CI/CD workflows
- Monitor your OpenAI usage to avoid unexpected charges

## API Costs

Be aware that ChatGPT API calls have associated costs:
- Check your usage at [OpenAI Usage](https://platform.openai.com/account/usage/overview)
- Set spending limits in your OpenAI account settings

## Troubleshooting

### "OPENAI_API_KEY is not set"
- Make sure you created a `.env` file with your API key
- Verify the file exists in the root directory

### "Invalid API Key"
- Double-check your API key is correct
- Ensure there are no extra spaces or quotes in your `.env` file

### "Model not found"
- Verify the model name (gpt-4, gpt-3.5-turbo, etc.) is valid
- Check your OpenAI account has access to the model

## Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [ChatGPT API Reference](https://platform.openai.com/docs/guides/gpt)
- [Best Practices](https://platform.openai.com/docs/guides/safety-best-practices)

## License

MIT

## Support

For issues or questions, please open a GitHub issue in this repository.
