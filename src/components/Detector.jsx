import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import * as HandsModule from '@mediapipe/hands';
import * as DrawingUtilsModule from '@mediapipe/drawing_utils';

// Handle both ESM and CommonJS/UMD styles
const Hands = HandsModule.Hands || HandsModule.default?.Hands || HandsModule.default;
const drawingUtils = DrawingUtilsModule.default || DrawingUtilsModule;
import { Loader2, Camera, CameraOff, Sparkles } from 'lucide-react';
import SignDisplay from './SignDisplay';

export default function Detector() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [detectorStatus, setDetectorStatus] = useState('Initializing AI...');
  const [prediction, setPrediction] = useState({ sign: '-', confidence: 0 });
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      },
    });

    hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7,
    });

    hands.onResults(onResults);

    if (typeof webcamRef.current !== 'undefined' && webcamRef.current !== null) {
      const cameraCheck = setInterval(() => {
        if (webcamRef.current?.video?.readyState === 4) {
          setIsLoaded(true);
          setDetectorStatus('Ready to Detect');
          
          const processVideo = async () => {
            if (isActive && webcamRef.current?.video) {
              await hands.send({ image: webcamRef.current.video });
            }
            requestAnimationFrame(processVideo);
          };
          processVideo();
          clearInterval(cameraCheck);
        }
      }, 100);
    }

    return () => {
      hands.close();
    };
  }, [isActive]);

  const onResults = (results) => {
    const videoWidth = webcamRef.current.video.videoWidth;
    const videoHeight = webcamRef.current.video.videoHeight;

    canvasRef.current.width = videoWidth;
    canvasRef.current.height = videoHeight;

    const canvasCtx = canvasRef.current.getContext('2d');
    canvasCtx.clearRect(0, 0, videoWidth, videoHeight);

    if (results.multiHandLandmarks) {
      for (const landmarks of results.multiHandLandmarks) {
        // Draw landmarks
        drawingUtils.drawConnectors(canvasCtx, landmarks, drawingUtils.HAND_CONNECTIONS, {
          color: '#6366f1',
          lineWidth: 4,
        });
        drawingUtils.drawLandmarks(canvasCtx, landmarks, {
          color: '#fff',
          lineWidth: 2,
          radius: 4,
        });

        // Simple Rule-Based Detection Example (Peace Sign / Scissors)
        detectSimpleSign(landmarks);
      }
    } else {
      setPrediction({ sign: '-', confidence: 0 });
    }
  };

  const detectSimpleSign = (landmarks) => {
    // Basic logic for demonstration
    // Index finger tip (8) and middle finger tip (12) are up, others are down for "Peace"
    const indexTip = landmarks[8];
    const indexPip = landmarks[6];
    const middleTip = landmarks[12];
    const middlePip = landmarks[10];
    const ringTip = landmarks[16];
    const pinkyTip = landmarks[20];

    const isIndexUp = indexTip.y < indexPip.y;
    const isMiddleUp = middleTip.y < middlePip.y;
    const isRingDown = ringTip.y > landmarks[14].y;
    const isPinkyDown = pinkyTip.y > landmarks[18].y;

    if (isIndexUp && isMiddleUp && isRingDown && isPinkyDown) {
      setPrediction({ sign: 'PEACE / V', confidence: 0.95 });
    } else if (isIndexUp && !isMiddleUp && isRingDown && isPinkyDown) {
      setPrediction({ sign: 'INDEX UP / 1', confidence: 0.88 });
    } else if (!isIndexUp && !isMiddleUp && !isRingDown && !isPinkyDown) {
      setPrediction({ sign: 'FIST / A', confidence: 0.82 });
    } else {
      setPrediction({ sign: 'Detecting...', confidence: 0.5 });
    }
  };

  return (
    <section id="detector" className="pt-32 pb-20 px-4 flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Main Video Container */}
          <div className="relative flex-1 rounded-3xl overflow-hidden glass-panel aspect-video bg-black/40">
            {!isLoaded && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm">
                <Loader2 className="w-12 h-12 text-accent animate-spin mb-4" />
                <p className="text-slate-300 font-medium">{detectorStatus}</p>
              </div>
            )}
            
            <Webcam
              ref={webcamRef}
              className="w-full h-full object-cover"
              mirrored={true}
              audio={false}
            />
            
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover z-10"
              style={{ transform: 'scaleX(-1)' }}
            />

            <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${isLoaded ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-sm font-medium text-white/80 uppercase tracking-widest">{detectorStatus}</span>
            </div>
          </div>

          {/* Controls & Results */}
          <div className="w-full md:w-80 flex flex-col gap-6">
            <SignDisplay prediction={prediction} />
            
            <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                Actions
              </h3>
              
              <button 
                onClick={() => setIsActive(!isActive)}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-bold transition-all ${
                  isActive ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                }`}
              >
                {isActive ? <CameraOff className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
                {isActive ? 'Pause Detection' : 'Resume Detection'}
              </button>
              
              <div className="p-4 bg-slate-800/40 rounded-xl border border-white/5">
                <p className="text-xs text-slate-400 leading-relaxed text-center">
                  Position your hand clearly within the camera frame for accurate real-time landmark tracking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
