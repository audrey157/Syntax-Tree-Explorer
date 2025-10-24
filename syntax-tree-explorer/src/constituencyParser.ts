import config from './config'

export const constituencyParser =
{
    parse: async (content: string) => {
        try {
            const response = await fetch(`${config.syntaxTreeApiUrl}/constituency`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ "text": content }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error calling API:', error);
            throw error;
        }
    }
};
