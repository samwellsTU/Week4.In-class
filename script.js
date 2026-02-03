// Create Audio Context
const mySuperSpecialAudioContext = new AudioContext();

let tonic = 261.63;

//-------SINE TONES----------------------------------------------------

let myOsc = new OscillatorNode(mySuperSpecialAudioContext);
myOsc.frequency.value = tonic;
myOsc.type = "square";

let anotherOsc = new OscillatorNode(mySuperSpecialAudioContext);
anotherOsc.frequency.value = (tonic * 5) / 2;

let yetanotherOsc = new OscillatorNode(mySuperSpecialAudioContext);
yetanotherOsc.frequency.value = (tonic * 7) / 4;
yetanotherOsc.type = "square";

let yetanotherOsc2 = new OscillatorNode(mySuperSpecialAudioContext);
yetanotherOsc2.frequency.value = (tonic * 21) / 16;

//LFO STUFF

let lfo = new OscillatorNode(mySuperSpecialAudioContext);
lfo.frequency.value = 0.1;

let lfoGain = new GainNode(mySuperSpecialAudioContext);
lfoGain.gain.value = 0.0001;

//-------------comb filter---------------------------

let delay = new DelayNode(mySuperSpecialAudioContext);
delay.delayTime.value = 1 / tonic;

let feedback = new GainNode(mySuperSpecialAudioContext);
feedback.gain.value = 0.999;

//------------------filter

let highPass = new BiquadFilterNode(mySuperSpecialAudioContext);
highPass.type = "highpass";
highPass.frequency.value = tonic;
highPass.Q.value = 30;

//-----------------master fader
let masterFader = new GainNode(mySuperSpecialAudioContext);
masterFader.gain.value = 0.01;

//-------CONNECTIONS----------------------------------------------------

myOsc.connect(delay);
anotherOsc.connect(delay);
yetanotherOsc.connect(delay);
yetanotherOsc2.connect(delay);

delay.connect(highPass).connect(masterFader);
delay.connect(feedback);
feedback.connect(delay);

lfo.connect(lfoGain).connect(delay.delayTime);

masterFader.connect(mySuperSpecialAudioContext.destination);

//start my oscillators
myOsc.start();
anotherOsc.start();
yetanotherOsc.start();
yetanotherOsc2.start();
lfo.start();

let myButton = document.querySelector("button");

myButton.onclick = () => mySuperSpecialAudioContext.resume();
