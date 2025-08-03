import { exec } from 'child_process';
import path from 'path';

export function transcribeAudio(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.resolve('./test/transcribe.py'); // adjust if needed

    const command = `//Users/shreeganeshnayak/Github-projects/.venv/bin/python3 ${scriptPath} "${filePath}"`;

    exec(command, (error, stdout, stderr) => {
      if (error) return reject(`Error: ${error.message}`);
      if (stderr) console.error(`stderr: ${stderr}`);
      
      try {
        const result = JSON.parse(stdout);
        resolve(result.text);
      } catch (parseError) {
        reject(`Failed to parse transcription: ${parseError}`);
      }
    });
  });
}

transcribeAudio('./test/audio.wav')
  .then(result => console.log('Transcription:', result))
  .catch(err => console.error('Transcription failed:', err));