import { cohere } from "./aiConfig.js";

export const chatWithAi = async (prompt) => {
    try
    {
        const response = await cohere.v2.chat({
            model: process.env.COHERE_MODEL,
            messages: [{role: "user", content: prompt}],
            temperature: 0.1
        });

        console.log(response.message?.content.join(' ').text);

        return {
            status: "ok",
            response: response.message.content[0].text
        }
    }
    catch(err)
    {
        return {
            status: "bad",
            error: err.message
        }
    }
}