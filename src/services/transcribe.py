from faster_whisper import WhisperModel
import sys
import json

model = WhisperModel("tiny", device="cpu", compute_type="int8")

def transcribe(audio_path: str) -> str:
    segments, info = model.transcribe(audio_path, beam_size=5)
    transcript = " ".join([segment.text for segment in segments])
    return transcript.strip()

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(1)
    
    result = transcribe(sys.argv[1])
    print(json.dumps({"text": result})) 