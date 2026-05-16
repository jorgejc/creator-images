import OpenAI from 'openai';

const apiKey = process.env.REACT_APP_OPENAI_API_KEY || process.env.REACT_APP_API_KEY;

const openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true
});

const extractImagesFromResponse = (response) =>
    (response.output || [])
        .filter((output) => output.type === 'image_generation_call' && output.result)
        .map((output) => ({
            url: `data:image/png;base64,${output.result}`
        }));

const createImage = async (data) => {
    if (!apiKey) {
        throw new Error('Missing REACT_APP_OPENAI_API_KEY');
    }

    const total = Number.isInteger(Number(data.n)) ? Math.max(1, Math.min(10, Number(data.n))) : 1;
    const sizeInstruction = data.size ? `Target image size: ${data.size}.` : '';
    const input = `${data.prompt} ${sizeInstruction}`.trim();

    const responses = await Promise.all(
        Array.from({ length: total }).map(() =>
            openai.responses.create({
                model: process.env.REACT_APP_OPENAI_MODEL || 'gpt-4.1-mini',
                input,
                tools: [{ type: 'image_generation' }]
            })
        )
    );

    const images = responses.flatMap((response) => extractImagesFromResponse(response));

    return {
        data: {
            data: images
        }
    };
};

export {
    createImage
}