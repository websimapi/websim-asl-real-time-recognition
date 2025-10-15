import { Camera } from './camera.js';
import { HandDetector } from './hand-detector.js';
import { Renderer } from './renderer.js';
import { gestures } from './gestures.js';
import * as FP from 'fingerpose';

const videoElement = document.getElementById('video');
const canvasElement = document.getElementById('canvas');
const gestureOutputElement = document.getElementById('gesture-output');
const loadingElement = document.getElementById('loading');

async function main() {
    const camera = new Camera(videoElement);
    const handDetector = new HandDetector();
    const renderer = new Renderer(canvasElement, gestureOutputElement);
    
    const gestureEstimator = new FP.default.GestureEstimator(gestures);

    try {
        await camera.init();
        await handDetector.init();
        loadingElement.style.display = 'none';
        console.log("Initialization complete. Starting prediction loop.");
    } catch (error) {
        console.error("Initialization failed:", error);
        loadingElement.innerHTML = `<p>Error: ${error.message}.<br>Please check camera permissions and refresh.</p>`;
        return;
    }
    
    renderer.setCanvasSize(videoElement.videoWidth, videoElement.videoHeight);

    async function predictionLoop() {
        const hands = await handDetector.detect(videoElement);
        renderer.draw(videoElement, hands);

        if (hands.length > 0) {
            // Use keypoints (2D) instead of keypoints3D for fingerpose
            const landmarks = hands[0].keypoints.map(point => [point.x, point.y, point.z || 0]);
            const estimatedGestures = gestureEstimator.estimate(landmarks, 8.5); // score threshold
            
            if (estimatedGestures.gestures.length > 0) {
                // Get the gesture with the highest score
                const bestGesture = estimatedGestures.gestures.reduce((prev, current) => 
                    (prev.score > current.score) ? prev : current
                );
                renderer.updateGesture(bestGesture.name);
            } else {
                 renderer.updateGesture('No gesture recognized');
            }
        } else {
             renderer.updateGesture('No hand detected');
        }

        requestAnimationFrame(predictionLoop);
    }

    predictionLoop();
}

main();