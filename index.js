import 'dotenv/config';
import OpenAI from 'openai';
import fs from 'fs';

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.APIKEY,
});

async function UsingIaModelVoiceInput() {
  try {
    const audioBuffer = fs.readFileSync('./audio.wav');
    const audioBase64 = audioBuffer.toString('base64');

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-lite-001',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Transcreva este áudio.',
            },
            {
              type: 'input_audio',
              input_audio: {
                data: audioBase64,
                format: 'wav',
              },
            },
          ],
        },
      ],
    });

    console.log(JSON.stringify(completion.choices[0].message, null, 2));
  } catch (error) {
    console.error('Erro na requisição:', error.message);
  }
}

UsingIaModelVoiceInput();
