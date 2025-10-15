import * as FP from 'fingerpose';

const { Finger, FingerCurl, FingerDirection, GestureDescription } = FP.default;

// ASL 'A'
const aGesture = new GestureDescription('A');
aGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
aGesture.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 0.9);
aGesture.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.9);
aGesture.addDirection(Finger.Thumb, FingerDirection.DiagonalUpRight, 0.9);
for(let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    aGesture.addCurl(finger, FingerCurl.FullCurl, 1.0);
    aGesture.addCurl(finger, FingerCurl.HalfCurl, 0.9);
}

// ASL 'B'
const bGesture = new GestureDescription('B');
for(let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    bGesture.addCurl(finger, FingerCurl.NoCurl, 1.0);
    bGesture.addDirection(finger, FingerDirection.VerticalUp, 1.0);
}
bGesture.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 0.9);
bGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 0.9);
bGesture.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.9);


// ASL 'C'
const cGesture = new GestureDescription('C');
for(let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky, Finger.Thumb]) {
    cGesture.addCurl(finger, FingerCurl.HalfCurl, 1.0);
    cGesture.addDirection(finger, FingerDirection.DiagonalUpLeft, 0.8);
     cGesture.addDirection(finger, FingerDirection.HorizontalLeft, 1.0);
}
cGesture.addDirection(Finger.Thumb, FingerDirection.HorizontalLeft, 1.0);


// ASL 'D'
const dGesture = new GestureDescription('D');
dGesture.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
dGesture.addDirection(Finger.Index, FingerDirection.VerticalUp, 1.0);
for(let finger of [Finger.Middle, Finger.Ring, Finger.Pinky, Finger.Thumb]) {
    dGesture.addCurl(finger, FingerCurl.FullCurl, 1.0);
    dGesture.addCurl(finger, FingerCurl.HalfCurl, 0.9);
}


// ASL 'E'
const eGesture = new GestureDescription('E');
for(let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky, Finger.Thumb]) {
    eGesture.addCurl(finger, FingerCurl.FullCurl, 1.0);
    eGesture.addCurl(finger, FingerCurl.HalfCurl, 0.9);
}


// ASL 'V'
const vGesture = new GestureDescription('V');
vGesture.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
vGesture.addDirection(Finger.Index, FingerDirection.VerticalUp, 1.0);
vGesture.addCurl(Finger.Middle, FingerCurl.NoCurl, 1.0);
vGesture.addDirection(Finger.Middle, FingerDirection.VerticalUp, 1.0);
for(let finger of [Finger.Ring, Finger.Pinky, Finger.Thumb]) {
    vGesture.addCurl(finger, FingerCurl.FullCurl, 1.0);
    vGesture.addCurl(finger, FingerCurl.HalfCurl, 0.9);
}

export const gestures = [
    aGesture, bGesture, cGesture, dGesture, eGesture, vGesture
];