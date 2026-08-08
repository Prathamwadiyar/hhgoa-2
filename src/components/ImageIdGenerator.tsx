'use client';

import { useState, useRef } from 'react';
import HypeLoadingAdvert from '@/components/HypeLoadingAdvert';

export interface Template {
  id: string;
  name: string;
  vibe: string;
  src: string;
  badge: string;
  box: {
    left: number;
    top: number;
    width: number;
    height: number;
    bottom: number;
    right: number;
  };
  text: {
    name: { x: number; y: number; coverX: number; coverY: number; coverW: number; coverH: number; align: 'left' | 'center' };
    role: { x: number; y: number; coverX: number; coverY: number; coverW: number; coverH: number; align: 'left' | 'center' };
    builderId?: { x: number; y: number; coverX: number; coverY: number; coverW: number; coverH: number; align: 'left' | 'center'; angle?: number; offsetX?: number };
    xUsername?: { x: number; y: number; coverX: number; coverY: number; coverW: number; coverH: number; align: 'left' | 'center' };
    quote?: { x: number; y: number; align: 'left' | 'center' };
    color: string;
    bgColor?: string;
  };
}

export const COOL_QUOTES = [
  "It works on my machine ¯\\_(ツ)_/¯",
  "Git push --force and Ram Ram 🙏",
  "100% bug free (trust me bro)",
  "Powered by caffeine & Goa beach breeze",
  "Centering a div since 2026",
  "Locked in Goa. Terminal open.",
  "Code in the morning, ocean at night",
  "No fluff. Just shipping.",
  "Debugging live on the sand",
  "Sleep is for post-demo day",
  "Bhai pehle chai pilao",
];

export const TEMPLATES: Template[] = [
  {
    id: 'goa-builder',
    name: 'GOA BUILDER',
    vibe: 'Chill Goa energy',
    badge: 'CLASSIC',
    src: '/hhgoa-poster-1.png',
    box: { left: 317, top: 563, width: 450, height: 480, right: 766, bottom: 1042 },
    text: {
      name: { x: 430, y: 1107, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      role: { x: 420, y: 1167, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      builderId: { x: 450, y: 550, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left', angle: 0 },
      color: '#7a2f00',
      bgColor: '#ffffff',
    }
  },
  {
    id: 'game-on',
    name: 'GAME ON',
    vibe: 'Full hackathon mode',
    badge: 'ACTION',
    src: '/hhgoa-poster-2.png',
    box: { left: 240, top: 457, width: 585, height: 570, right: 824, bottom: 1026 },
    text: {
      name: { x: 395, y: 1072, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      role: { x: 395, y: 1132, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      builderId: { x: 415, y: 446, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left', angle: 0 },
      color: '#7a2f00',
      bgColor: '#fafafa',
    }
  },
  {
    id: 'pixel-arcade',
    name: 'PIXEL ARCADE',
    vibe: 'Retro 8-bit builder mode',
    badge: '8-BIT',
    src: '/hhgoa-poster-3.png',
    box: { left: 294, top: 431, width: 492, height: 440, right: 785, bottom: 870 },
    text: {
      name: { x: 295, y: 985, coverX: 290, coverY: 960, coverW: 450, coverH: 30, align: 'left' },
      role: { x: 255, y: 1036, coverX: 250, coverY: 1010, coverW: 490, coverH: 30, align: 'left' },
      builderId: { x: 350, y: 1085, coverX: 345, coverY: 1060, coverW: 390, coverH: 30, align: 'left' },
      color: '#3d0000',
    }
  },
  {
    id: 'sunset-vibe',
    name: 'SUNSET RETRO',
    vibe: 'Goa beach & meme quote mode',
    badge: 'NEW',
    src: '/hhgoa-poster-4.png',
    box: { left: 71, top: 417, width: 292, height: 301, right: 363, bottom: 718 },
    text: {
      name: { x: 660, y: 448, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      role: { x: 660, y: 526, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      builderId: { x: 660, y: 605, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      xUsername: { x: 660, y: 689, coverX: 0, coverY: 0, coverW: 0, coverH: 0, align: 'left' },
      quote: { x: 540, y: 775, align: 'center' },
      color: '#fee101',
    }
  }
];

const generateRandomId = () => `HHG26-${Math.floor(1000 + Math.random() * 9000)}`;

export default function ImageIdGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template>(TEMPLATES[0]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [xUsername, setXUsername] = useState('@builder');
  const [builderIdNum, setBuilderIdNum] = useState(generateRandomId);
  const [quote, setQuote] = useState(() => COOL_QUOTES[Math.floor(Math.random() * COOL_QUOTES.length)]);
  
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  // Transformation states
  const [zoom, setZoom] = useState<number>(1.0);
  const [rotation, setRotation] = useState<number>(0);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);

  const [generating, setGenerating] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const randomizeId = () => setBuilderIdNum(generateRandomId());
  const shuffleQuote = () => setQuote(COOL_QUOTES[Math.floor(Math.random() * COOL_QUOTES.length)]);

  const triggerGeneration = () => {
    if (!imageSrc) return;
    setShowAd(true);
  };

  const handleAdComplete = () => {
    setShowAd(false);
    executeCanvasRender();
  };

  const executeCanvasRender = () => {
    if (!imageSrc) return;
    setGenerating(true);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const templateImg = new Image();
    const userImg = new Image();

    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 2) {
        renderCanvas(ctx, canvas, templateImg, userImg);
      }
    };

    templateImg.crossOrigin = 'anonymous';
    userImg.crossOrigin = 'anonymous';

    templateImg.onload = checkLoaded;
    userImg.onload = checkLoaded;

    templateImg.src = selectedTemplate.src;
    userImg.src = imageSrc;
  };

  const renderCanvas = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    templateImg: HTMLImageElement,
    userImg: HTMLImageElement
  ) => {
    const w = 1080;
    const h = 1350;
    canvas.width = w;
    canvas.height = h;

    // 1. Create a transparent-masked version of the template image
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = w;
    tempCanvas.height = h;
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) return;

    tempCtx.drawImage(templateImg, 0, 0, w, h);
    const imgData = tempCtx.getImageData(0, 0, w, h);
    const data = imgData.data;

    const box = selectedTemplate.box;
    // Replace white/black pixels in the photo slot with transparency
    for (let y = box.top; y <= box.bottom; y++) {
      for (let x = box.left; x <= box.right; x++) {
        const idx = (y * w + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        if (selectedTemplate.id === 'sunset-vibe') {
          // White slot in poster 4
          if (r > 230 && g > 230 && b > 230) {
            data[idx + 3] = 0;
          }
        } else {
          // Black slots in posters 1, 2, 3
          if (r < 25 && g < 25 && b < 25) {
            data[idx + 3] = 0;
          }
        }
      }
    }
    tempCtx.putImageData(imgData, 0, 0);

    // 2. Draw user photo first (underneath) with rotation, zoom & offset transforms
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    
    // Clip to the photo box slot with rounded corners if Poster 4 or Poster 3
    ctx.beginPath();
    if (selectedTemplate.id === 'sunset-vibe') {
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(box.left, box.top, box.width, box.height, 55);
      } else {
        ctx.rect(box.left, box.top, box.width, box.height);
      }
    } else if (selectedTemplate.id === 'pixel-arcade') {
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(box.left, box.top, box.width, box.height, 50);
      } else {
        ctx.rect(box.left, box.top, box.width, box.height);
      }
    } else {
      ctx.rect(box.left, box.top, box.width, box.height);
    }
    ctx.clip();

    const userW = userImg.width;
    const userH = userImg.height;

    // Calculate Aspect Fill scale
    const baseScale = Math.max(box.width / userW, box.height / userH);
    const finalW = userW * baseScale * zoom;
    const finalH = userH * baseScale * zoom;

    // Center point of photo box
    const centerX = box.left + box.width / 2 + offsetX;
    const centerY = box.top + box.height / 2 + offsetY;

    ctx.translate(centerX, centerY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.drawImage(userImg, -finalW / 2, -finalH / 2, finalW, finalH);
    ctx.restore();

    // 3. Draw the masked template image on top
    ctx.drawImage(tempCanvas, 0, 0, w, h);

    // 4. Draw Custom Text Fields
    if (selectedTemplate.id === 'sunset-vibe') {
      // Print values starting to the RIGHT of the yellow pills in bright HH Goa Yellow (#fee101) with black outline
      const drawYellowText = (x: number, y: number, text: string) => {
        ctx.save();
        ctx.font = 'bold 24px "Victor Mono", monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';

        // Black outline shadow for high contrast on green background
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.strokeText(text, x, y);

        // HH Goa Signature Yellow Fill
        ctx.fillStyle = '#fee101';
        ctx.fillText(text, x, y);
        ctx.restore();
      };

      const txt = selectedTemplate.text;
      drawYellowText(txt.name.x, txt.name.y, name.toUpperCase() || 'YOUR NAME');
      drawYellowText(txt.role.x, txt.role.y, role.toUpperCase() || 'YOUR ROLE');
      drawYellowText(txt.builderId!.x, txt.builderId!.y, builderIdNum || 'HHG26-4209');
      
      const handle = xUsername.startsWith('@') ? xUsername : `@${xUsername}`;
      drawYellowText(txt.xUsername!.x, txt.xUsername!.y, handle || '@builder');
    } else {
      // Posters 1, 2, 3 text rendering logic
      if (selectedTemplate.text.bgColor && selectedTemplate.text.name.coverW > 0) {
        ctx.fillStyle = selectedTemplate.text.bgColor;
        ctx.fillRect(
          selectedTemplate.text.name.coverX,
          selectedTemplate.text.name.coverY,
          selectedTemplate.text.name.coverW,
          selectedTemplate.text.name.coverH
        );
        ctx.fillRect(
          selectedTemplate.text.role.coverX,
          selectedTemplate.text.role.coverY,
          selectedTemplate.text.role.coverW,
          selectedTemplate.text.role.coverH
        );
      }

      ctx.fillStyle = selectedTemplate.text.color;
      ctx.textAlign = selectedTemplate.text.name.align;
      ctx.textBaseline = 'alphabetic';

      const fontName = selectedTemplate.id === 'pixel-arcade' ? 'monospace' : '"Victor Mono", monospace';
      ctx.font = `bold 24px ${fontName}`;

      ctx.fillText(name.toUpperCase() || 'ANONYMOUS BUILDER', selectedTemplate.text.name.x, selectedTemplate.text.name.y);
      ctx.fillText(role.toUpperCase() || 'SHIPPING PROJECTS', selectedTemplate.text.role.x, selectedTemplate.text.role.y);

      if (selectedTemplate.text.builderId) {
        const bId = selectedTemplate.text.builderId;
        const displayId = builderIdNum || 'HHG26-4209';
        
        ctx.save();
        if (bId.angle !== undefined && bId.angle !== 0) {
          ctx.translate(bId.x, bId.y);
          ctx.rotate((bId.angle * Math.PI) / 180);
          ctx.fillStyle = '#7a2f00';
          ctx.font = 'bold 24px "Victor Mono", monospace';
          const dx = bId.offsetX || 0;
          ctx.fillText(displayId, dx, 0);
        } else {
          ctx.fillStyle = '#7a2f00';
          ctx.font = 'bold 24px "Victor Mono", monospace';
          ctx.fillText(displayId, bId.x, bId.y);
        }
        ctx.restore();
      }
    }

    // 5. Print Meme Quote between sun and photo in Poster 4
    if (selectedTemplate.text.quote) {
      ctx.save();
      ctx.textAlign = 'center';
      
      const quoteY = selectedTemplate.text.quote.y;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 3;
      
      const qText = `"${quote}"`;
      ctx.font = 'italic bold 22px "Victor Mono", monospace';
      const textWidth = ctx.measureText(qText).width;
      
      const px = 24;
      const boxW = textWidth + px * 2;
      const boxH = 44;
      const boxX = 540 - boxW / 2;
      const boxY = quoteY - 26;

      // Draw shadow and badge box
      ctx.fillStyle = '#000000';
      ctx.fillRect(boxX + 4, boxY + 4, boxW, boxH);
      
      ctx.fillStyle = '#fffbe8';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      // Quote text
      ctx.fillStyle = '#ff0080';
      ctx.textBaseline = 'middle';
      ctx.fillText(qText, 540, quoteY - 4);
      ctx.restore();
    }

    // 6. Output generated image data URL & instant scroll to results
    const dataUrl = canvas.toDataURL('image/png');
    setGeneratedImage(dataUrl);
    setGenerating(false);

    // Instant lag-free scroll navigation
    requestAnimationFrame(() => {
      const el = document.getElementById('result-section');
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    });
  };

  const handleFileUpload = (file: File) => {
    if (file && (file.type.startsWith('image/') || file.name.endsWith('.heic'))) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageSrc(e.target?.result as string);
        setZoom(1.0);
        setRotation(0);
        setOffsetX(0);
        setOffsetY(0);
      };
      reader.readAsDataURL(file);
    }
  };

  const rotatePhoto = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const resetTransforms = () => {
    setZoom(1.0);
    setRotation(0);
    setOffsetX(0);
    setOffsetY(0);
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.download = `hh-goa-id-${name.toLowerCase().replace(/\s+/g, '-') || 'builder'}.png`;
    link.href = generatedImage;
    link.click();
  };

  const shareOnX = () => {
    const handle = xUsername.startsWith('@') ? xUsername : `@${xUsername}`;
    const text = encodeURIComponent(`Just locked in my HH Goa 2026 Image ID as ${handle}! Quote: "${quote}" #FrameInGoa @hhgoa`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  const handleReset = () => {
    setImageSrc(null);
    setGeneratedImage(null);
    setName('');
    setRole('');
    resetTransforms();
    randomizeId();
    shuffleQuote();
    document.getElementById('generator-section')?.scrollIntoView({ behavior: 'auto' });
  };

  return (
    <div ref={containerRef} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* 3-Second Hype Loading Screen */}
      <HypeLoadingAdvert isOpen={showAd} onComplete={handleAdComplete} />

      {/* Generator section */}
      <section id="generator-section" className="scroll-mt-20">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-hh-pink font-semibold mb-2">HH GOA 2026 IDENTITY CREATOR</p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-hh-green uppercase">CREATE YOUR IMAGE ID</h2>
        </div>

        {/* Integrated Template Selection Grid inside Generator */}
        <div className="mb-8 sm:mb-12 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-1">
            <label className="text-xs uppercase tracking-widest font-bold text-hh-black">
              01 / CHOOSE TEMPLATE VIBE
            </label>
            <span className="text-[11px] sm:text-xs font-mono text-neutral-500">
              {selectedTemplate.name} — {selectedTemplate.vibe}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {TEMPLATES.map((tpl) => (
              <div
                key={tpl.id}
                onClick={() => setSelectedTemplate(tpl)}
                className={`group cursor-pointer border-2 overflow-hidden bg-white p-2 sm:p-3 transition-all duration-200 ${
                  selectedTemplate.id === tpl.id
                    ? 'border-hh-pink shadow-[4px_4px_0px_0px_rgba(255,0,128,1)] sm:shadow-[6px_6px_0px_0px_rgba(255,0,128,1)] bg-hh-pink/5 scale-[1.01]'
                    : 'border-black hover:border-hh-green hover:shadow-[4px_4px_0px_0px_rgba(11,104,57,1)]'
                }`}
              >
                <div className="aspect-[4/5] bg-neutral-100 overflow-hidden relative mb-1.5 sm:mb-2">
                  <img
                    src={tpl.src}
                    alt={tpl.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-1.5 left-1.5 text-[8px] sm:text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-black text-white">
                    {tpl.badge}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="overflow-hidden pr-1">
                    <h4 className="text-[11px] sm:text-xs font-bold text-black tracking-tight truncate">{tpl.name}</h4>
                    <p className="text-[9px] sm:text-[10px] font-mono text-neutral-500 truncate">{tpl.vibe}</p>
                  </div>
                  <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-black flex items-center justify-center flex-shrink-0 ${
                    selectedTemplate.id === tpl.id ? 'bg-hh-pink' : 'bg-transparent'
                  }`}>
                    {selectedTemplate.id === tpl.id && <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-white rounded-full" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Generator Controls & Live Interactive Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-5xl mx-auto">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 bg-white border border-black p-4 sm:p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-hh-black border-b border-black/10 pb-3 flex justify-between items-center">
              <span>02 / ID CREDENTIALS & PHOTO</span>
              <span className="text-[10px] sm:text-xs font-mono font-normal text-neutral-400">STEP 2 OF 2</span>
            </h3>

            {/* Photo Upload & Transformation Controls */}
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-wider font-bold block">Photo Upload & Crop Controls</label>
              
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  if (e.dataTransfer.files?.[0]) {
                    handleFileUpload(e.dataTransfer.files[0]);
                  }
                }}
                className={`border-2 border-dashed cursor-pointer p-4 min-h-[110px] sm:min-h-[120px] flex flex-col items-center justify-center text-center transition-colors ${
                  dragOver ? 'border-hh-pink bg-hh-pink/5' : 'border-neutral-300 hover:border-hh-green bg-neutral-50'
                }`}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      handleFileUpload(e.target.files[0]);
                    }
                  }}
                />
                
                {imageSrc ? (
                  <div className="flex items-center space-x-3 sm:space-x-4 w-full justify-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-hh-green flex-shrink-0">
                      <img src={imageSrc} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-black">Mugshot Loaded</p>
                      <p className="text-[10px] sm:text-[11px] font-mono text-neutral-500">Click or drag to swap photo</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm font-bold tracking-tight text-neutral-800">DROP YOUR FACE HERE</p>
                    <p className="text-[10px] sm:text-xs text-neutral-400 font-mono">Supports JPG, PNG, HEIC</p>
                  </div>
                )}
              </div>

              {/* Photo Manipulation Controls (Rotate, Zoom, Shift) */}
              {imageSrc && (
                <div className="bg-neutral-50 border border-black/10 p-3 sm:p-4 space-y-3 sm:space-y-4 rounded-sm">
                  <div className="flex items-center justify-between border-b border-black/10 pb-2">
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-black">ADJUST PHOTO POSITION</span>
                    <button
                      type="button"
                      onClick={resetTransforms}
                      className="text-[10px] font-mono text-neutral-500 hover:text-hh-pink underline"
                    >
                      Reset
                    </button>
                  </div>

                  {/* Zoom Slider & Buttons */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span>Zoom / Scale ({Math.round(zoom * 100)}%)</span>
                      <div className="space-x-1">
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
                          className="px-2 py-0.5 bg-white border border-black text-xs font-bold hover:bg-neutral-200"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setZoom((z) => Math.min(2.5, z + 0.1))}
                          className="px-2 py-0.5 bg-white border border-black text-xs font-bold hover:bg-neutral-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2.5"
                      step="0.05"
                      value={zoom}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="w-full accent-hh-pink cursor-pointer"
                    />
                  </div>

                  {/* Rotate & Pan Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                    <button
                      type="button"
                      onClick={rotatePhoto}
                      className="w-full py-2 bg-white border border-black text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-black hover:text-white transition-colors"
                    >
                      <span>🔄 Rotate ({rotation}°)</span>
                    </button>

                    <div className="flex items-center justify-between sm:justify-center space-x-2 text-xs font-mono bg-white border border-black/20 px-3 py-1.5 sm:py-0">
                      <span className="text-[10px] whitespace-nowrap">Pan X/Y</span>
                      <div className="flex items-center space-x-2">
                        <input
                          type="range"
                          min="-150"
                          max="150"
                          value={offsetX}
                          onChange={(e) => setOffsetX(parseInt(e.target.value))}
                          className="w-14 sm:w-16 accent-hh-green cursor-pointer"
                          title="Horizontal Pan"
                        />
                        <input
                          type="range"
                          min="-150"
                          max="150"
                          value={offsetY}
                          onChange={(e) => setOffsetY(parseInt(e.target.value))}
                          className="w-14 sm:w-16 accent-hh-green cursor-pointer"
                          title="Vertical Pan"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Text Inputs */}
            <div className="space-y-4">
              <div>
                <label htmlFor="name-input" className="block text-xs uppercase tracking-wider font-bold mb-1">
                  Builder Name
                </label>
                <input
                  id="name-input"
                  type="text"
                  placeholder="e.g. SATOSHI"
                  maxLength={18}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-black font-mono focus:outline-none focus:ring-1 focus:ring-hh-pink"
                />
              </div>

              <div>
                <label htmlFor="role-input" className="block text-xs uppercase tracking-wider font-bold mb-1">
                  Stack / Role
                </label>
                <input
                  id="role-input"
                  type="text"
                  placeholder="e.g. FULLSTACK / DESIGN"
                  maxLength={22}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border border-black font-mono focus:outline-none focus:ring-1 focus:ring-hh-pink"
                />
              </div>

              {/* Auto-generated Builder ID Read-Only Display */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="builder-id-input" className="text-xs uppercase tracking-wider font-bold">
                    BUILDER ID (AUTO-ASSIGNED)
                  </label>
                  <button
                    type="button"
                    onClick={randomizeId}
                    className="text-[10px] font-mono text-hh-pink font-bold hover:underline"
                  >
                    🎲 Regenerate ID
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    id="builder-id-input"
                    type="text"
                    readOnly
                    value={builderIdNum}
                    className="w-full px-4 py-3 border border-black font-mono text-neutral-600 bg-neutral-100 cursor-not-allowed font-bold"
                  />
                  <span className="text-[10px] font-mono font-bold bg-hh-yellow text-black px-2 py-1 border border-black whitespace-nowrap">
                    AUTO
                  </span>
                </div>
              </div>

              {/* X Username Field */}
              <div>
                <label htmlFor="x-username-input" className="block text-xs uppercase tracking-wider font-bold mb-1">
                  X (Twitter) Handle {selectedTemplate.id === 'sunset-vibe' && <span className="text-hh-pink">* (DISPLAYED ON POSTER 4)</span>}
                </label>
                <input
                  id="x-username-input"
                  type="text"
                  placeholder="e.g. @satoshi"
                  maxLength={18}
                  value={xUsername}
                  onChange={(e) => setXUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-black font-mono focus:outline-none focus:ring-1 focus:ring-hh-pink"
                />
              </div>

              {/* Poster 4 Meme Quote Picker */}
              {selectedTemplate.id === 'sunset-vibe' && (
                <div className="bg-hh-yellow/20 border border-hh-yellow p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs uppercase tracking-wider font-bold text-black">
                      MEME / CODING QUOTE (POSTER 4)
                    </label>
                    <button
                      type="button"
                      onClick={shuffleQuote}
                      className="text-[10px] font-mono font-bold text-hh-pink hover:underline"
                    >
                      🎲 Shuffle Quote
                    </button>
                  </div>
                  <input
                    type="text"
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    maxLength={40}
                    className="w-full px-3 py-2 border border-black font-mono text-xs focus:outline-none focus:ring-1 focus:ring-hh-pink bg-white"
                  />
                  <p className="text-[10px] font-mono text-neutral-500">Displayed in the open space between the sun and photo box.</p>
                </div>
              )}
            </div>

            <button
              onClick={triggerGeneration}
              disabled={!imageSrc || generating}
              className={`w-full py-4 border-2 border-black font-bold uppercase tracking-widest text-sm transition-all duration-200 ${
                !imageSrc || generating
                  ? 'bg-neutral-200 text-neutral-400 border-neutral-300 cursor-not-allowed'
                  : 'bg-hh-green text-white hover:bg-black hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
              }`}
            >
              {generating ? 'GENERATING ID...' : 'GENERATE IMAGE ID'}
            </button>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full bg-white border border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-center mb-3 border-b border-black/10 pb-2">
                <p className="text-xs font-mono text-neutral-500 uppercase tracking-wider font-bold">
                  LIVE DRAFT PREVIEW
                </p>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-hh-yellow text-black border border-black">
                  {selectedTemplate.name}
                </span>
              </div>
              
              <div className="relative aspect-[4/5] bg-neutral-900 border border-neutral-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
                  {imageSrc ? (
                    <div className="w-full h-full relative">
                      {/* Background poster */}
                      <img src={selectedTemplate.src} className="w-full h-full object-cover" alt="" />
                      
                      {/* Crop user photo in correct slot with transform styling & rounded corners if Poster 4 */}
                      <div 
                        className="absolute overflow-hidden"
                        style={{
                          left: `${(selectedTemplate.box.left / 1080) * 100}%`,
                          top: `${(selectedTemplate.box.top / 1350) * 100}%`,
                          width: `${(selectedTemplate.box.width / 1080) * 100}%`,
                          height: `${(selectedTemplate.box.height / 1350) * 100}%`,
                          borderRadius: selectedTemplate.id === 'sunset-vibe' ? '18.5%' : selectedTemplate.id === 'pixel-arcade' ? '50px' : '0px',
                        }}
                      >
                        <div className="w-full h-full relative flex items-center justify-center">
                          <img
                            src={imageSrc}
                            alt=""
                            className="w-full h-full object-cover select-none transition-transform duration-75"
                            style={{
                              transform: `translate(${offsetX * 0.3}px, ${offsetY * 0.3}px) rotate(${rotation}deg) scale(${zoom})`,
                            }}
                          />
                        </div>
                      </div>
                      
                      {/* Live Text Overlay Placeholder */}
                      {selectedTemplate.id === 'sunset-vibe' ? (
                        <>
                          {/* Live Preview Text Values positioned to the right of yellow pills in HH Goa Yellow (#fee101) */}
                          <div 
                            className="absolute text-left font-bold font-mono text-[#fee101] text-[10px] tracking-tight truncate drop-shadow-[0_1px_1px_rgba(0,0,0,1)]"
                            style={{ left: '61.5%', top: '32.4%' }}
                          >
                            {name.toUpperCase() || 'YOUR NAME'}
                          </div>

                          <div 
                            className="absolute text-left font-bold font-mono text-[#fee101] text-[10px] tracking-tight truncate drop-shadow-[0_1px_1px_rgba(0,0,0,1)]"
                            style={{ left: '61.5%', top: '38.2%' }}
                          >
                            {role.toUpperCase() || 'YOUR ROLE'}
                          </div>

                          <div 
                            className="absolute text-left font-bold font-mono text-[#fee101] text-[10px] tracking-tight truncate drop-shadow-[0_1px_1px_rgba(0,0,0,1)]"
                            style={{ left: '61.5%', top: '44.1%' }}
                          >
                            {builderIdNum || 'HHG26-4209'}
                          </div>

                          <div 
                            className="absolute text-left font-bold font-mono text-[#fee101] text-[10px] tracking-tight truncate drop-shadow-[0_1px_1px_rgba(0,0,0,1)]"
                            style={{ left: '61.5%', top: '50.3%' }}
                          >
                            {xUsername || '@builder'}
                          </div>

                          {/* Live Quote Overlay between sun and photo */}
                          <div
                            className="absolute left-1/2 -translate-x-1/2 text-center"
                            style={{ top: '56.5%' }}
                          >
                            <span className="bg-[#fffbe8] text-[#ff0080] border border-black text-[9px] font-bold italic px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] truncate max-w-[200px] inline-block">
                              "{quote}"
                            </span>
                          </div>
                        </>
                      ) : selectedTemplate.id === 'goa-builder' ? (
                        <>
                          {/* Live Preview for Poster 1: Name, Role, and Frame Header Builder ID */}
                          <div 
                            className="absolute text-left font-bold font-mono text-[#7a2f00] text-[10px] tracking-tight truncate px-0.5"
                            style={{ left: '39.8%', top: '82.0%' }}
                          >
                            {name.toUpperCase() || 'YOUR NAME'}
                          </div>

                          <div 
                            className="absolute text-left font-bold font-mono text-[#7a2f00] text-[10px] tracking-tight truncate px-0.5"
                            style={{ left: '38.9%', top: '86.4%' }}
                          >
                            {role.toUpperCase() || 'YOUR ROLE'}
                          </div>

                          {/* Builder ID on Top of Frame in front of Builder ID: */}
                          <div
                            className="absolute font-bold font-mono text-[9px] text-[#7a2f00] tracking-tight"
                            style={{ left: '41.5%', top: '40.7%' }}
                          >
                            {builderIdNum || 'HHG26-4209'}
                          </div>
                        </>
                      ) : selectedTemplate.id === 'game-on' ? (
                        <>
                          {/* Live Preview for Poster 2: Name, Role, and Frame Header Builder ID */}
                          <div 
                            className="absolute text-left font-bold font-mono text-[#7a2f00] text-[10px] tracking-tight truncate px-0.5"
                            style={{ left: '36.6%', top: '79.4%' }}
                          >
                            {name.toUpperCase() || 'YOUR NAME'}
                          </div>

                          <div 
                            className="absolute text-left font-bold font-mono text-[#7a2f00] text-[10px] tracking-tight truncate px-0.5"
                            style={{ left: '36.6%', top: '83.9%' }}
                          >
                            {role.toUpperCase() || 'YOUR ROLE / STACK'}
                          </div>

                          {/* Builder ID on Top of Frame in front of BUILDER ID: */}
                          <div
                            className="absolute font-bold font-mono text-[9px] text-[#7a2f00] tracking-tight"
                            style={{ left: '38.4%', top: '33.0%' }}
                          >
                            {builderIdNum || 'HHG26-4209'}
                          </div>
                        </>
                      ) : selectedTemplate.id === 'pixel-arcade' ? (
                        <div 
                          className="absolute text-left font-bold font-mono tracking-tight text-[10px] space-y-1.5"
                          style={{
                            left: '27%',
                            width: '45%',
                            top: '71.5%',
                            color: selectedTemplate.text.color,
                          }}
                        >
                          <div className="truncate font-mono font-bold">
                            {name.toUpperCase() || 'YOUR NAME'}
                          </div>
                          <div className="truncate font-mono font-bold pt-0.5">
                            {role.toUpperCase() || 'YOUR ROLE / STACK'}
                          </div>
                          <div className="truncate font-mono font-bold pt-0.5 pl-6">
                            {builderIdNum || 'HHG26-4209'}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <div className="text-center text-neutral-500 p-8">
                      <p className="text-lg font-bold mb-2">NO PHOTO YET</p>
                      <p className="text-xs font-mono">Upload a photo to see live card adjustments</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hidden processing Canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Step 4: Results */}
      {generatedImage && (
        <section id="result-section" className="scroll-mt-20 border-t border-black/10 pt-20">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-hh-pink font-semibold mb-2">03 / FINISHED</p>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-hh-green">MAKE YOUR MARK.</h2>
          </div>

          <div className="flex flex-col items-center max-w-xl mx-auto space-y-8">
            <div className="border border-black p-4 bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <img
                src={generatedImage}
                alt="HH Goa 2026 Image ID"
                loading="eager"
                className="w-full max-w-sm h-auto border border-neutral-200 mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
              <button
                onClick={downloadImage}
                className="py-4 bg-hh-yellow text-black border border-black font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-150 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                DOWNLOAD ID
              </button>
              
              <button
                onClick={shareOnX}
                className="py-4 bg-black text-white border border-black font-bold uppercase tracking-wider hover:bg-hh-pink transition-colors duration-150 shadow-[4px_4px_0px_0px_rgba(255,0,128,1)]"
              >
                SHARE ON X
              </button>
            </div>

            <button
              onClick={handleReset}
              className="text-xs font-mono uppercase underline hover:text-hh-pink transition-colors"
            >
              CREATE ANOTHER IDENTITY
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
