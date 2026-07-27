import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X, RotateCcw, Eye, Box, Layers, Palette, ShieldCheck, Sparkles, Sliders } from 'lucide-react';
import { ColorOption, Product } from '../types';
import { GC3D_COLORS } from '../data/materials';

interface ThreeViewerModalProps {
  product: Product | null;
  selectedColor?: ColorOption;
  onClose: () => void;
  onSelectColor?: (color: ColorOption) => void;
}

export const ThreeViewerModal: React.FC<ThreeViewerModalProps> = ({
  product,
  selectedColor = GC3D_COLORS[0],
  onClose,
  onSelectColor,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeColor, setActiveColor] = useState<ColorOption>(selectedColor);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [materialFinish, setMaterialFinish] = useState<'silk' | 'matte' | 'glass'>('silk');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!product || !mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color('#0a0d14');

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 15, 30);
    camera.lookAt(0, 0, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight1.position.set(20, 30, 20);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xa855f7, 0.8);
    dirLight2.position.set(-20, -10, -10);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(0, 20, 10);
    scene.add(pointLight);

    // 5. 3D Print Bed Grid Visualizer (3D Printer build plate e.g. 250x250mm)
    const gridHelper = new THREE.GridHelper(30, 30, 0x38bdf8, 0x1e293b);
    gridHelper.position.y = -5;
    scene.add(gridHelper);

    // 6. Geometry construction based on product model shape
    let geometry: THREE.BufferGeometry;

    switch (product.modelShape3D) {
      case 'dragon': {
        // Articulated segments simulation using TorusKnot / complex geometry
        geometry = new THREE.TorusKnotGeometry(4.5, 1.4, 120, 16);
        break;
      }
      case 'vase': {
        // Spiral planter shape
        geometry = new THREE.CylinderGeometry(3.5, 2.5, 8, 32, 16, true);
        break;
      }
      case 'stand': {
        // Headphone/controller stand geometry
        geometry = new THREE.DodecahedronGeometry(5, 1);
        break;
      }
      case 'gear': {
        // Mechanical gear shape
        geometry = new THREE.CylinderGeometry(5, 5, 2, 24);
        break;
      }
      case 'keychain': {
        // Keychain bar
        geometry = new THREE.BoxGeometry(9, 2.5, 0.8);
        break;
      }
      case 'lamp': {
        // Lithophane lamp cylinder/sphere
        geometry = new THREE.IcosahedronGeometry(5, 3);
        break;
      }
      default:
        geometry = new THREE.TorusKnotGeometry(4, 1.2, 100, 16);
    }

    // Material with 3D print layer lines texture effect or silk sheen
    const initialColor = new THREE.Color(activeColor.hex);
    const material = new THREE.MeshStandardMaterial({
      color: initialColor,
      roughness: activeColor.type === 'silk' ? 0.2 : 0.5,
      metalness: activeColor.type === 'silk' ? 0.6 : 0.1,
      wireframe: wireframe,
    });
    materialRef.current = material;

    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    meshRef.current = mesh;
    scene.add(mesh);

    // Mouse drag interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !meshRef.current) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      meshRef.current.rotation.y += deltaX * 0.01;
      meshRef.current.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElement = mountRef.current;
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate && meshRef.current && !isDragging) {
        meshRef.current.rotation.y += 0.008;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (domElement) domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (rendererRef.current && domElement) {
        domElement.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, [product]);

  // Update material properties dynamically
  useEffect(() => {
    if (!materialRef.current) return;
    materialRef.current.color.set(activeColor.hex);
    materialRef.current.wireframe = wireframe;

    if (materialFinish === 'silk') {
      materialRef.current.roughness = 0.2;
      materialRef.current.metalness = 0.6;
    } else if (materialFinish === 'matte') {
      materialRef.current.roughness = 0.8;
      materialRef.current.metalness = 0.05;
    } else {
      materialRef.current.roughness = 0.1;
      materialRef.current.metalness = 0.9;
    }
    materialRef.current.needsUpdate = true;
  }, [activeColor, wireframe, materialFinish]);

  if (!product) return null;

  const handleColorChange = (color: ColorOption) => {
    setActiveColor(color);
    if (onSelectColor) {
      onSelectColor(color);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh]">
        
        {/* Left Side: 3D Interactive Canvas */}
        <div className="relative flex-1 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-[350px] lg:min-h-[500px] flex items-center justify-center">
          
          {/* Header Controls */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/60 text-xs text-slate-300">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Visor 3D en Tiempo Real (Arrastra para rotar)</span>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 z-20 p-2 bg-slate-800/80 text-slate-300 hover:text-white rounded-full border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Canvas Mount */}
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Floating Canvas Action Buttons */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
            <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                  autoRotate ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{autoRotate ? 'Giro Activo' : 'Pausado'}</span>
              </button>

              <button
                onClick={() => setWireframe(!wireframe)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                  wireframe ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Malla 3D</span>
              </button>
            </div>

            {/* Bounding dimensions badge */}
            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
              <Box className="w-4 h-4 text-cyan-400" />
              <span>
                Dim.: <strong className="text-white">{product.dimensionsMm.x}</strong> x{' '}
                <strong className="text-white">{product.dimensionsMm.y}</strong> x{' '}
                <strong className="text-white">{product.dimensionsMm.z} mm</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Material & Color Customizer Panel */}
        <div className="w-full lg:w-96 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Vista de Producción GC3D
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{product.name}</h3>
              </div>
              <button
                onClick={onClose}
                className="hidden lg:flex p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-6">{product.description}</p>

            {/* Color Selector */}
            <div className="mb-6">
              <label className="text-xs font-medium text-slate-300 mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-cyan-400" /> Color del Filamento:
                </span>
                <span className="text-cyan-300 font-bold">{activeColor.name}</span>
              </label>

              <div className="grid grid-cols-4 gap-2 mt-2">
                {product.availableColors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => handleColorChange(color)}
                    className={`relative p-2 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      activeColor.name === color.name
                        ? 'bg-slate-800 border-cyan-400 shadow-md shadow-cyan-950'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-full shadow-inner border border-white/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-[10px] text-slate-300 font-medium truncate w-full text-center">
                      {color.name.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Material Finish Simulator */}
            <div className="mb-6">
              <label className="text-xs font-medium text-slate-300 mb-2 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-purple-400" /> Acabado Superficial:
              </label>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'silk', label: 'Seda / Brillo', desc: 'Satinado premium' },
                  { id: 'matte', label: 'Mate', desc: 'Antirreflejo' },
                  { id: 'glass', label: 'Técnico', desc: 'Resistente' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setMaterialFinish(f.id as any)}
                    className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                      materialFinish === f.id
                        ? 'bg-purple-950/40 border-purple-500 text-purple-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="font-semibold">{f.label}</div>
                    <div className="text-[10px] opacity-70">{f.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Print Tech Specifications */}
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 space-y-2 text-xs text-slate-300 mb-6">
              <div className="flex justify-between">
                <span className="text-slate-400">Tiempo de Impresión:</span>
                <span className="font-semibold text-white">~{product.estimatedPrintTimeHours}hs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Peso en Filamento:</span>
                <span className="font-semibold text-white">{product.weightGrams}g</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Relleno Recomendado:</span>
                <span className="font-semibold text-cyan-400">{product.infillDefaultPct}% Infill</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Precio Base</span>
              <span className="text-2xl font-extrabold text-white">
                ${product.price.toLocaleString('es-AR')}
              </span>
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-950 flex items-center gap-2"
            >
              <span>Aplicar & Volver</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
