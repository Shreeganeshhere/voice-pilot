import { PvRecorder } from "@picovoice/pvrecorder-node";
import { Porcupine, BuiltinKeyword } from "@picovoice/porcupine-node";
    
//   const accessKey = "${ACCESS_KEY}"
//   let porcupine = new Porcupine(
//       accessKey,
//       [BuiltinKeyword.GRASSHOPPER, BuiltinKeyword.BUMBLEBEE, BuiltinKeyword.JARVIS],
//       [0.5, 0.65, 0.7]
//   );
 
// const recorder = new PvRecorder(512);
// recorder.start();

// const keywords = ['grasshopper', 'bumblebee', 'porcupine'];

// // Stop the recorder after 5 seconds
// (async () => {
//     const stopAfterMs = 5000;
//     const startTime = Date.now();

//     while (true) {
//         const audioFrame = await recorder.read();
//         const keywordIndex = porcupine.process(audioFrame);

//         if (keywordIndex >= 0) {
//             console.log(`Detected: ${keywords[keywordIndex]}`);
//         }

//         if (Date.now() - startTime > stopAfterMs) {
//             console.log("Stopping after 5 seconds.");
//             await recorder.stop();
//             recorder.release();
//             porcupine.release();
//             break;
//         }
//     }
// })();
export async function detectKeywords(accessKey: string, stopAfterMs: number = 5000) {
    const porcupine = new Porcupine(
        accessKey,
        [BuiltinKeyword.GRASSHOPPER, BuiltinKeyword.BUMBLEBEE, BuiltinKeyword.JARVIS],
        [0.5, 0.65, 0.7]
    );

    const recorder = new PvRecorder(512);
    const keywords = ['grasshopper', 'bumblebee', 'porcupine'];

    try {
        recorder.start();
        const startTime = Date.now();

        while (true) {
            const audioFrame = await recorder.read();
            const keywordIndex = porcupine.process(audioFrame);

            if (keywordIndex >= 0) {
                console.log(`Detected: ${keywords[keywordIndex]}`);
            }

            if (Date.now() - startTime > stopAfterMs) {
                console.log("Stopping after timeout.");
                break;
            }
        }
    } finally {
        await recorder.stop();
        recorder.release();
        porcupine.release();
    }
}