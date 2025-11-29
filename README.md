# AI Chinese Sentence Generator (HSK)

This project generates diverse Chinese sentence examples for HSK levels 1-2 using AI models from **OpenAI** and **Moonshot AI (Kimi)**. It provides Pinyin, Thai translations, and outputs the result in a clean JSON format.

## Features

- **Multi-Model Support**:
  - `openai.mjs`: Uses OpenAI models (e.g., `gpt-4o-mini`, `gpt-4.1-nano`).
  - `kimi.mjs`: Uses Moonshot AI models (e.g., `kimi-k2-turbo-preview`).
- **Structured Output**: Returns data in JSON format containing Sentence, Pinyin, and Thai Translation.
- **Execution Timer**: Logs the time taken for each API request.
- **Secure Configuration**: Uses `.env` for API key management.

## Prerequisites

- **Node.js**: Version **v21.7.0** or higher (required for native `.env` support via `process.loadEnvFile()`).

## Installation

1. Clone the repository or download the files.
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

1. Create a `.env` file in the root directory.
2. Add your API keys:
   ```env
   OPENAI_API_KEY="your-openai-api-key"
   MOONSHOT_API_KEY="your-moonshot-api-key"
   ```

## Usage

### Run OpenAI Script
```bash
node openai.mjs
```

### Run Kimi (Moonshot AI) Script
```bash
node kimi.mjs
```

## Output Example

```json
[
  {
    "sentence": "今天天气非常好。",
    "pinyin": "Jīntiān tiānqì fēicháng hǎo.",
    "translation": "วันนี้อากาศดีมาก"
  },
  {
    "sentence": "我非常喜欢吃苹果。",
    "pinyin": "Wǒ fēicháng xǐhuān chī píngguǒ.",
    "translation": "ฉันชอบกินแอปเปิ้ลมาก"
  }
]
```
*Execution Time: 3.45s*
