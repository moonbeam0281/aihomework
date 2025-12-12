import { chatWithAi, chatWithAiBooks } from "./aiHandler.js"

export const handleChatRequest = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt)
            return res.status(400).json({
                status: "bad",
                error: "Prompt is required"
            });
        
        const result = await chatWithAi(prompt);

        if(result.status == "ok")
        {
            res.status(200).json({
                status: "ok",
                response: result.response
            });
        } else {
            res.status(500).json({
                status: "bad",
                error: "AI is out of order. Try again later",
                errMessage: result.error
            })
        }
    }
    catch (err) {
        return res.status(500).json({
            status: "bad",
            error: err.message
        })
    }
}

export const handleChatBooksRequest = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt)
            return res.status(400).json({
                status: "bad",
                error: "Prompt is required"
            });
        
        const result = await chatWithAiBooks(prompt);

        if(result.status == "ok")
        {
            res.status(200).json({
                status: "ok",
                response: result.response
            });
        } else {
            res.status(500).json({
                status: "bad",
                error: "AI is out of order. Try again later",
                errMessage: result.error
            })
        }
    }
    catch (err) {
        return res.status(500).json({
            status: "bad",
            error: err.message
        })
    }
}