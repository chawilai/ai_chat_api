import OpenAI from "openai";
process.loadEnvFile();

const client = new OpenAI({
    apiKey: process.env.MOONSHOT_API_KEY,
    baseURL: "https://api.moonshot.ai/v1",
});

const model = "kimi-k2-turbo-preview";

async function main() {
    try {
        console.log("Starting request...");
        const startTime = Date.now();
        const completion = await client.chat.completions.create({
            // Model Options & Pricing (per 1M tokens):
            // --- Kimi K2 Series (New Generation) ---
            // 1. kimi-k2-turbo-preview  - Input: $1.15 (Hit: $0.15) | Output: $8.00 | Context: 262k (Recommended)
            // 2. kimi-k2-0905-preview   - Input: $0.60 (Hit: $0.15) | Output: $2.50 | Context: 262k
            // 3. kimi-k2-thinking       - Input: $0.60 (Hit: $0.15) | Output: $2.50 | Context: 262k
            
            // --- Kimi Latest (Auto-Scaling Billing) ---
            // 4. kimi-latest            - Auto-selects tier based on context length:
            //                             <= 8k:   In $0.20 | Out $2.00
            //                             <= 32k:  In $1.00 | Out $3.00
            //                             <= 128k: In $2.00 | Out $5.00
            //                             (Cache Hit Input is always $0.15)

            // --- Moonshot V1 (Legacy) ---
            // 5. moonshot-v1-8k         - Input: $0.20 | Output: $2.00 | Context: 8k
            // 6. moonshot-v1-32k        - Input: $1.00 | Output: $3.00 | Context: 32k
            // 7. moonshot-v1-128k       - Input: $2.00 | Output: $5.00 | Context: 128k
    
            model: model,
            messages: [
                { role: "system", content: "You are an expert Chinese language teacher specializing in HSK levels. You provide appropriate sentence examples with Pinyin and accurate Thai translations." },
                { role: "user", content: "Please provide 5 diverse and unique example sentences in Chinese for HSK level 1-2 using the word '非常'. Avoid repetitive examples. Include Pinyin and Thai translations. Return only JSON format with structure [{'sentence': '', 'pinyin': '', 'translation': ''}, ...]." }
            ],
            temperature: 0.8,
        });

        // example response
        // {
        //     id: 'chatcmpl-692b1706018fde3535482e5c',
        //     object: 'chat.completion',
        //     created: 1764431622,
        //     model: 'kimi-k2-turbo-preview',
        //     choices: [ { index: 0, message: [Object], finish_reason: 'stop' } ],
        //     usage: {
        //         prompt_tokens: 95,
        //         completion_tokens: 427,
        //         total_tokens: 522,
        //         cached_tokens: 95
        //     }
        // }
        
        const content = completion.choices[0].message.content   ;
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
        console.log(`Token Input: ${completion.usage.prompt_tokens}`);
        console.log(`Token Output: ${completion.usage.completion_tokens}`);
        console.log(`Token Context: ${completion.usage.total_tokens}`);
    } catch (error) {
        console.error("Error:", error);
    }
}

main();
