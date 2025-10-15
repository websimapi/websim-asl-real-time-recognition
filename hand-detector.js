import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-webgl';
import * as handPoseDetection from '@tensorflow-models/hand-pose-detection';
import '@mediapipe/hands';

export class HandDetector {
    constructor() {
        this.detector = null;
    }

    async init() {
        await tf.setBackend('webgl');
        const model = handPoseDetection.SupportedModels.MediaPipeHands;
        const detectorConfig = {
            runtime: 'mediapipe',
            solutionPath: 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240',
            modelType: 'full'
        };
        this.detector = await handPoseDetection.createDetector(model, detectorConfig);
        console.log("Hand detector initialized.");
    }

    async detect(videoElement) {
        if (!this.detector) {
            console.error("Detector not initialized.");
            return [];
        }
        return this.detector.estimateHands(videoElement, {
            flipHorizontal: true
        });
    }
}

