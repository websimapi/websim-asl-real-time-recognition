export class Renderer {
    constructor(canvasElement, gestureOutputElement) {
        this.canvasElement = canvasElement;
        this.ctx = this.canvasElement.getContext('2d');
        this.gestureOutputElement = gestureOutputElement;
        this.lastGesture = "";
    }

    setCanvasSize(width, height) {
        this.canvasElement.width = width;
        this.canvasElement.height = height;
    }

    draw(video, hands) {
        // Draw video frame
        this.ctx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
        this.ctx.drawImage(video, 0, 0, this.canvasElement.width, this.canvasElement.height);
        
        // Draw hand landmarks
        if (hands.length > 0) {
            this.drawLandmarks(hands);
        }
    }

    drawLandmarks(hands) {
        for (const hand of hands) {
            for (const keypoint of hand.keypoints) {
                this.ctx.fillStyle = 'aqua';
                this.ctx.beginPath();
                this.ctx.arc(keypoint.x, keypoint.y, 5, 0, 2 * Math.PI);
                this.ctx.fill();
            }
        }
    }
    
    updateGesture(gesture) {
        if (gesture !== this.lastGesture) {
            this.gestureOutputElement.children[0].textContent = gesture;
            this.lastGesture = gesture;
        }
    }
}

