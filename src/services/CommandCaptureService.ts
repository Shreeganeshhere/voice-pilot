import { Cobra } from "@picovoice/cobra-node";
import { PvRecorder } from "@picovoice/pvrecorder-node";

export async function captureVoice(accessKey: string, durationMs: number = 5000): Promise<void> {
    const cobra = new Cobra(accessKey);
    const recorder = new PvRecorder(512);
    recorder.start();

    try {
        const startTime = Date.now();

        while (true) {
            const audioFrame = await recorder.read();
            const voiceProbability = cobra.process(audioFrame);
            console.log(voiceProbability);
            if (voiceProbability > 0.5) {
                const elapsedSeconds = ((Date.now() - startTime) / 1000).toFixed(2);
                console.log(`Voice detected at ${elapsedSeconds} seconds with probability: ${voiceProbability}`);
            }

             if (Date.now() - startTime > durationMs) {
                console.log(`Stopping after ${durationMs / 1000} seconds.`);
                break;
            }
        }
    } finally {
        await recorder.stop();
        recorder.release();
        cobra.release();
    }
}

// call the function
const accessKey = "ScgEloee+X0sYLCFOYbYovm1b1IZE/drZxy1cdVQiWvnUS+iMVUMeg=="; // Replace with your actual access key
const durationMs = 10000; // Set the desired duration in milliseconds

captureVoice(accessKey, durationMs).catch((error) => {
    console.error("Error capturing voice:", error);
});

