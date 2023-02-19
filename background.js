chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'defineWord') {
    chrome.storage.local.get(['openaiApiKey'], async (result) => {
      const apiKey = result.openaiApiKey;
      if (!apiKey) {
        sendResponse({ error: 'Missing API Key' });
        return;
      }

      try {
        const prompt = `You are a context-aware dictionary. 
Provide a concise, 1-2 sentence definition of the word "${request.word}" specifically as it is used in the following sentence:
"${request.sentence}"

Definition only, no extra conversational text.`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2
          })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const definition = data.choices[0].message.content.trim();
        sendResponse({ definition });
      } catch (err) {
        sendResponse({ error: err.message });
      }
    });

    return true; 
  }
});
