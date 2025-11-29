import OpenAI from "openai";
process.loadEnvFile();
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const model = "gpt-4.1-nano";

console.log("Starting request...");
const startTime = Date.now();
const response = await client.responses.create({
    // Model Options & Pricing (Standard Tier, per 1M tokens):
    // --- GPT-5 Series ---
    // gpt-5.1           - Input: $1.25 | Output: $10.00
    // gpt-5             - Input: $1.25 | Output: $10.00
    // gpt-5-mini        - Input: $0.25 | Output: $2.00
    // gpt-5-nano        - Input: $0.05 | Output: $0.40
    
    // --- GPT-4.1 Series ---
    // gpt-4.1           - Input: $2.00 | Output: $8.00
    // gpt-4.1-mini      - Input: $0.40 | Output: $1.60
    // gpt-4.1-nano      - Input: $0.10 | Output: $0.40

    // --- GPT-4o Series ---
    // gpt-4o            - Input: $2.50 | Output: $10.00
    // gpt-4o-mini       - Input: $0.15 | Output: $0.60
    
    // --- O-Series (Reasoning) ---
    // o1                - Input: $15.00 | Output: $60.00
    // o3                - Input: $2.00  | Output: $8.00
    // o3-mini           - Input: $1.10  | Output: $4.40
    // o4-mini           - Input: $1.10  | Output: $4.40
    
    model: model, // Active model
    input: "Please provide 5 diverse and unique example sentences in Chinese for HSK level 1-2 using the word '非常'. Avoid repetitive examples. Include Pinyin and Thai translations. Return only JSON format with structure [{'sentence': '', 'pinyin': '', 'translation': ''}, ...].",
    temperature: 0.8,
});

// example response
// {
//   id: 'resp_066756165c60725700692b175e8ad08193a16bdd9f3fcaaafd',
//   object: 'response',
//   created_at: 1764431710,
//   status: 'completed',
//   background: false,
//   billing: { payer: 'developer' },
//   error: null,
//   incomplete_details: null,
//   instructions: null,
//   max_output_tokens: null,
//   max_tool_calls: null,
//   model: 'gpt-4.1-nano-2025-04-14',
//   output: [
//     {
//       id: 'msg_066756165c60725700692b175ed88881938049ad4be45a6a2d',
//       type: 'message',
//       status: 'completed',
//       content: [Array],
//       role: 'assistant'
//     }
//   ],
//   parallel_tool_calls: true,
//   previous_response_id: null,
//   prompt_cache_key: null,
//   prompt_cache_retention: null,
//   reasoning: { effort: null, summary: null },
//   safety_identifier: null,
//   service_tier: 'default',
//   store: true,
//   temperature: 0.8,
//   text: { format: { type: 'text' }, verbosity: 'medium' },
//   tool_choice: 'auto',
//   tools: [],
//   top_logprobs: 0,
//   top_p: 1,
//   truncation: 'disabled',
//   usage: {
//     input_tokens: 65,
//     input_tokens_details: { cached_tokens: 0 },
//     output_tokens: 264,
//     output_tokens_details: { reasoning_tokens: 0 },
//     total_tokens: 329
//   },
//   user: null,
//   metadata: {},
//   output_text: '```json\n' +
//     '[\n' +
//     '  {\n' +
//     '    "sentence": "我非常喜欢吃苹果。",\n' +
//     '    "pinyin": "Wǒ fēicháng xǐhuan chī píngguǒ.",\n' +
//     '    "translation": "ฉันชอบกินแอปเปิ้ลมาก ๆ."\n' +
//     '  },\n' +
//     '  {\n' +
//     '    "sentence": "天气非常热。",\n' +
//     '    "pinyin": "Tiānqì fēicháng rè.",\n' +
//     '    "translation": "อากาศร้อนมาก."\n' +
//     '  },\n' +
//     '  {\n' +
//     '    "sentence": "他非常高兴。",\n' +
//     '    "pinyin": "Tā fēicháng gāoxìng.",\n' +
//     '    "translation": "เขายินดีมาก ๆ."\n' +
//     '  },\n' +
//     '  {\n' +
//     '    "sentence": "这本书非常有意思。",\n' +
//     '    "pinyin": "Zhè běn shū fēicháng yǒuyìsi.",\n' +
//     '    "translation": "หนังสือเล่มนี้น่าสนใจมาก ๆ."\n' +
//     '  },\n' +
//     '  {\n' +
//     '    "sentence": "我非常忙，没有时间。",\n' +
//     '    "pinyin": "Wǒ fēicháng máng, méiyǒu shíjiān.",\n' +
//     '    "translation": "ฉันยุ่งมาก ไม่มีเวลา."\n' +
//     '  }\n' +
//     ']\n' +
//     '```'
// }

const content = response.output_text;
try {
    const cleanContent = content.replace(/```json\n?|\n?```/g, "").trim();
    const parsed = JSON.parse(cleanContent);
    console.log(JSON.stringify(parsed, null, 2));
} catch (e) {
    console.log("Raw Output (Not JSON):");
    console.log(content);
}
const endTime = Date.now();
console.log(`Execution Time: ${((endTime - startTime) / 1000).toFixed(2)}s`);
console.log(`Model: ${model}`);
console.log(`Token Input: ${response.usage.input_tokens}`);
console.log(`Token Output: ${response.usage.output_tokens}`);
console.log(`Token Context: ${response.usage.total_tokens}`);