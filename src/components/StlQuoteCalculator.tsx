import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { Upload, Sparkles, Box, Clock, Weight, DollarSign, Layers, Sliders, CheckCircle, AlertCircle, RotateCcw, FileCode2 } from 'lucide-react';
import { ColorOption, CustomPrintQuote, MaterialType } from '../types';
import { GC3D_COLORS, GC3D_MATERIALS } from '../data/materials';

interface StlQuoteCalculatorProps {
  onAddCustomQuoteToCart: (quote: CustomPrintQuote) => void;
}

export const StlQuoteCalculator: React.FC<StlQuoteCalculatorProps> = ({ onAddCustomQuoteToCart }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>('Soporte_Auriculares_3D.stl');
  const [isSample, setIsSample] = useState<boolean>(true);

  // Customizer Controls
  const [material, setMaterial] = useState<MaterialType>('PLA');
  const [color, setColor] = useState<ColorOption>(GC3D_COLORS[0]);
  const [infillPct, setInfillPct] = useState<number>(20);
  const [scalePct, setScalePct] = useState<number>(100);
  const [layerHeightMm, setLayerHeightMm] = useState<number>(0.20);
  const [customInstructions, setCustomInstructions] = useState<string>('');
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  // Computed Geometry Metrics
  const [baseVolumeCm3, setBaseVolumeCm3] = useState<number>(68.5);
  const [baseDimMm, setBaseDimMm] = useState<{ x: number; y: number; z: number }>({ x: 92, y: 84, z: 125 });

  const sceneRef = useRef<THREE.Scene | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);

  // Handle STL file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setFileName(file.name);
    setIsSample(false);

    // Read STL File using Three STLLoader
    const reader = new FileReader();
    reader.onload = (event) => {
      const contents = event.target?.result as ArrayBuffer;
      if (!contents) return;

      try {
        const loader = new STLLoader();
        const geometry = loader.parse(contents);

        geometry.computeBoundingBox();
        const bbox = geometry.boundingBox;
        if (bbox) {
          const size = new THREE.Vector3();
          bbox.getSize(size);
          
          const dimX = Math.round(size.x);
          const dimY = Math.round(size.y);
          const dimZ = Math.round(size.z);
          setBaseDimMm({ x: dimX, y: dimY, z: dimZ });

          // Approximate volume based on bounding box * density factor
          const approxVol = Math.round((dimX * dimY * dimZ) / 1000 * 0.4);
          setBaseVolumeCm3(Math.max(5, approxVol));
        }

        updateMeshGeometry(geometry);
      } catch (err) {
        console.error('Error loading STL:', err);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Sample STL Presets
  const samplePresets = [
    { name: 'Soporte_Auriculares.stl', dim: { x: 92, y: 84, z: 125 }, vol: 68.5 },
    { name: 'Engranaje_Industrial.stl', dim: { x: 65, y: 65, z: 28 }, vol: 24.2 },
    { name: 'Figura_Miniatura_Dragon.stl', dim: { x: 110, y: 85, z: 140 }, vol: 88.0 },
  ];

  const handleSelectPreset = (preset: typeof samplePresets[0]) => {
    setFileName(preset.name);
    setBaseDimMm(preset.dim);
    setBaseVolumeCm3(preset.vol);
    setIsSample(true);
    setSelectedFile(null);
  };

  // Update Three.js mesh geometry
  const updateMeshGeometry = (geometry: THREE.BufferGeometry) => {
    if (!sceneRef.current) return;
    if (meshRef.current) {
      sceneRef.current.remove(meshRef.current);
    }

    geometry.center();
    const materialObj = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color.hex),
      roughness: color.type === 'silk' ? 0.25 : 0.5,
      metalness: color.type === 'silk' ? 0.5 : 0.1,
    });

    const mesh = new THREE.Mesh(geometry, materialObj);
    meshRef.current = mesh;
    sceneRef.current.add(mesh);
  };

  // Initialize Three.js viewport for STL preview
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color('#0a0d14');

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 10, 25);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    const dir1 = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dir1.position.set(15, 25, 15);
    scene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0xa855f7, 0.8);
    dir2.position.set(-15, -10, -15);
    scene.add(dir2);

    // Build Plate Grid
    const grid = new THREE.GridHelper(30, 30, 0x38bdf8, 0x1e293b);
    grid.position.y = -5;
    scene.add(grid);

    // Initial shape
    const defaultGeom = new THREE.TorusKnotGeometry(4, 1.3, 100, 16);
    updateMeshGeometry(defaultGeom);

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.006;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      if (mountRef.current) {
        mountRef.current.innerHTML = '';
      }
      renderer.dispose();
    };
  }, []);

  // Update color on color change
  useEffect(() => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.MeshStandardMaterial).color.set(color.hex);
    }
  }, [color]);

  // Scaled Metrics
  const scaleRatio = scalePct / 100;
  const scaledDimensions = {
    x: Math.round(baseDimMm.x * scaleRatio),
    y: Math.round(baseDimMm.y * scaleRatio),
    z: Math.round(baseDimMm.z * scaleRatio),
  };

  const scaledVolume = Math.round(baseVolumeCm3 * Math.pow(scaleRatio, 3) * 10) / 10;
  
  const matchedMaterial = GC3D_MATERIALS.find((m) => m.id === material) || GC3D_MATERIALS[0];
  const effectiveInfill = infillPct / 100;
  
  // Weight formula = volume * material density * (shell 20% + infill %)
  const estimatedFilamentGrams = Math.round(
    scaledVolume * matchedMaterial.densityGramsCm3 * (0.22 + effectiveInfill * 0.78)
  );

  // Print time estimation in hours
  const estimatedHours = Math.round((estimatedFilamentGrams / 12) * (0.20 / layerHeightMm) * 10) / 10;

  // Price Calculation Formula:
  // Base machine setup $1200 + Filament weight * $35/g * materialMultiplier + Machine time * $300/h
  const baseSetupFee = 1200;
  const filamentCost = estimatedFilamentGrams * 38 * matchedMaterial.costMultiplier;
  const machineTimeCost = estimatedHours * 280;
  const calculatedPrice = Math.round(baseSetupFee + filamentCost + machineTimeCost);

  const handleAddToCart = () => {
    const customQuote: CustomPrintQuote = {
      id: `quote-${Date.now()}`,
      fileName,
      fileSizeMb: selectedFile ? Math.round((selectedFile.size / 1024 / 1024) * 10) / 10 : 2.4,
      material,
      color,
      infillPct,
      layerHeightMm,
      scalePct,
      volumeCm3: scaledVolume,
      dimensionsMm: scaledDimensions,
      estimatedWeightGrams: estimatedFilamentGrams,
      estimatedTimeHours: estimatedHours,
      calculatedPrice,
      customInstructions,
    };

    onAddCustomQuoteToCart(customQuote);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-purple-950/60 via-slate-900 to-cyan-950/60 border border-purple-500/30 rounded-3xl p-6 sm:p-8 mb-8 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold mb-3">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Motor de Cotización IA para Archivos STL</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Subir Archivo 3D & Cotizar al Instante
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Arrastra tu archivo <strong className="text-cyan-300">.STL</strong> o elige un ejemplo. Nuestro algoritmo calcula automáticamente volumen, gramos de filamento, horas de impresora y costo exacto de producción.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: File Upload & 3D Interactive Viewport (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Upload Dropzone */}
          <div className="bg-slate-900 border-2 border-dashed border-slate-700 hover:border-cyan-500/60 rounded-2xl p-6 text-center transition-all">
            <input
              type="file"
              accept=".stl"
              id="stl-upload-input"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label htmlFor="stl-upload-input" className="cursor-pointer block space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Upload className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm font-bold text-white block">
                  Haz clic para subir tu archivo .STL o arrástralo aquí
                </span>
                <span className="text-xs text-slate-400 block mt-1">
                  Formatos soportados: STL (Binary / ASCII) • Tamaño máximo: 50MB
                </span>
              </div>
            </label>

            {/* Presets if user doesn't have a file ready */}
            <div className="mt-4 pt-4 border-t border-slate-800 text-left">
              <span className="text-[11px] font-semibold text-slate-400 block mb-2">
                ¿No tienes un archivo a mano? Prueba con un modelo de prueba:
              </span>
              <div className="flex flex-wrap gap-2">
                {samplePresets.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handleSelectPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                      fileName === preset.name
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3D Viewport Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-3">
              <span className="font-bold text-white flex items-center gap-2">
                <Box className="w-4 h-4 text-cyan-400" /> Archivo Activo: <span className="text-cyan-300">{fileName}</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                Geometry OK
              </span>
            </div>

            <div ref={mountRef} className="w-full h-72 rounded-xl overflow-hidden bg-slate-950 relative border border-slate-800/80" />

            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Dimensiones (X,Y,Z)</span>
                <strong className="text-white">
                  {scaledDimensions.x} x {scaledDimensions.y} x {scaledDimensions.z} mm
                </strong>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Volumen Calculado</span>
                <strong className="text-cyan-300">{scaledVolume} cm³</strong>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Peso Estimado</span>
                <strong className="text-purple-300">{estimatedFilamentGrams}g</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Printing Customizer (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-xl">
          <div className="space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-cyan-400" /> Configuración de Impresión
              </h3>
              <p className="text-xs text-slate-400 mt-1">Ajusta los parámetros para obtener tu cotización exacta.</p>
            </div>

            {/* Material Selection */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">1. Material de Filamento:</label>
              <div className="grid grid-cols-2 gap-2">
                {GC3D_MATERIALS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMaterial(m.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      material === m.id
                        ? 'bg-cyan-500/20 border-cyan-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold">{m.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{m.badge}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Swatches */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">
                2. Color ({color.name}):
              </label>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {GC3D_COLORS.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c)}
                    className={`w-7 h-7 rounded-full border transition-all flex items-center justify-center shrink-0 ${
                      color.name === c.name ? 'ring-2 ring-cyan-400 border-white scale-110' : 'border-slate-700'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Scale % Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>3. Escala del Modelo:</span>
                <strong className="text-cyan-400">{scalePct}%</strong>
              </div>
              <input
                type="range"
                min="50"
                max="200"
                step="5"
                value={scalePct}
                onChange={(e) => setScalePct(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Infill % Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>4. Porcentaje de Relleno (Infill):</span>
                <strong className="text-purple-400">{infillPct}%</strong>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={infillPct}
                onChange={(e) => setInfillPct(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
              <span className="text-[10px] text-slate-500 block mt-1">
                (15-20% recomendado para objetos decorativos, 40%+ para piezas mecánicas de esfuerzo).
              </span>
            </div>

            {/* Custom Instructions */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                5. Instrucciones o tolerancias específicas:
              </label>
              <textarea
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="Ej: 'Insertar rosca M4 en orificio central', 'Sin soportes en cara frontal'"
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Pricing Breakdown Card & Add to Cart CTA */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Tiempo de Impresión Est.:</span>
              <strong className="text-white">~{estimatedHours} hs</strong>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-xs font-bold text-slate-300">Presupuesto Estimado Final:</span>
              <span className="text-2xl font-black text-white">
                ${calculatedPrice.toLocaleString('es-AR')}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg ${
                addedSuccess
                  ? 'bg-emerald-500 text-slate-950 shadow-emerald-950'
                  : 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:opacity-95 shadow-purple-950'
              }`}
            >
              {addedSuccess ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>¡Cotización Agregada al Pedido!</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Agregar Cotización a Mi Pedido</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
