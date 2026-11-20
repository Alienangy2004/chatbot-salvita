// ============================================================================
// src/components/Halcon3DStage.jsx
// Escenario 3D Interactivo con Three.js y GLTFLoader:
// - Carga los modelos 3D HD con texturas UV embebidas en formato .GLB desde /assets/:
//   * Hombre: /assets/Meshy_AI_Blue_Falcon_Mascot_1105201526_texture.glb
//   * Mujer:  /assets/Meshy_AI_GAM_Falcon_Mascot_1105201456_texture.glb
// - Deformación esquelética suave (pies fijos en el pedestal, giro natural de
//   cabeza y torso superior con el ratón/pantalla táctil, y apertura real del
//   pico sincronizada con el Lip-Sync 0-255 de la voz de Deepgram).
// ============================================================================

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { obtenerVolumenLipSync0a255, speakSalvitaText } from "../services/deepgramVoiceAgent";

const GLB_CACHE_VERSION = "v3.2";

export const MESHY_GLB_HOMBRE =
  `/assets/Meshy_AI_Blue_Falcon_Mascot_1105201526_texture.glb?v=${GLB_CACHE_VERSION}`;
export const MESHY_GLB_MUJER =
  `/assets/Meshy_AI_GAM_Falcon_Mascot_1105201456_texture.glb?v=${GLB_CACHE_VERSION}`;

export default function Halcon3DStage({
  animState,
  onTriggerFbRss,
  onTriggerFbPlugin
}) {
  const canvasRef = useRef(null);
  const [genero, setGenero] = useState("hombre");
  const [nombreArchivoActivo, setNombreArchivoActivo] = useState(
    "Meshy_AI_Blue_Falcon_Mascot_1105201526_texture.glb"
  );
  const [miradaTexto, setMiradaTexto] = useState("Activa (PC / Móvil)");
  const [lipSyncValor, setLipSyncValor] = useState(0);
  const [cargandoModelo, setCargandoModelo] = useState(true);

  const stageRefs = useRef({
    escena3D: null,
    camara3D: null,
    renderizador3D: null,
    relojThree: null,
    modeloActualHalcon: null,
    mallasDeformables: [],
    mixerHalcon: null,
    accionIdle3D: null,
    accionTalking3D: null,
    estadoAnimacionActual: "Idle",
    huesoCuerpo: null,
    huesoCuello: null,
    huesoCabeza: null,
    huesoMandibula: null,
    huesoAlaIzq: null,
    huesoAlaDer: null,
    pupilaIzqMesh: null,
    pupilaDerMesh: null,
    punteroRaton3D: { x: 0, y: 0, objetivoX: 0, objetivoY: 0 },
    aperturaPicoActual: 0,
    generoActual: "hombre",
    peticionCargaId: 0
  });

  function construirMallaArticuladaHalcon(gen) {
    const esMujer = gen === "mujer";
    const grupoRaiz = new THREE.Group();
    grupoRaiz.name = esMujer ? "Halcon_Mujer_Root" : "Halcon_Hombre_Root";

    const matPlumasOscuras = new THREE.MeshStandardMaterial({
      color: esMujer ? 0x1e3a5f : 0x172b4d,
      roughness: 0.55,
      metalness: 0.08
    });
    const matPechoCrema = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.65
    });
    const matUniformeITGAM = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.45,
      metalness: 0.05
    });
    const matPicoDorado = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.35,
      metalness: 0.15
    });
    const matInteriorBoca = new THREE.MeshStandardMaterial({
      color: 0xbe123c,
      roughness: 0.5
    });
    const matBlanco = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const matPupila = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.1 });
    const matAzulITGAM = new THREE.MeshStandardMaterial({
      color: 0x1b396a,
      roughness: 0.35,
      metalness: 0.2
    });

    const huesoCuerpo = new THREE.Group();
    huesoCuerpo.name = "Cuerpo";
    grupoRaiz.add(huesoCuerpo);

    const geoTorso = new THREE.CylinderGeometry(0.44, 0.52, 1.1, 24);
    const meshTorso = new THREE.Mesh(geoTorso, matUniformeITGAM);
    meshTorso.position.set(0, -0.22, 0);
    huesoCuerpo.add(meshTorso);

    const geoPecho = new THREE.SphereGeometry(0.4, 24, 24);
    geoPecho.scale(1.0, 1.2, 0.55);
    const meshPecho = new THREE.Mesh(geoPecho, matPechoCrema);
    meshPecho.position.set(0, 0.08, 0.26);
    huesoCuerpo.add(meshPecho);

    const geoGarra = new THREE.BoxGeometry(0.22, 0.16, 0.36);
    const garraIzq = new THREE.Mesh(geoGarra, matAzulITGAM);
    garraIzq.position.set(-0.22, -0.82, 0.1);
    const garraDer = new THREE.Mesh(geoGarra, matAzulITGAM);
    garraDer.position.set(0.22, -0.82, 0.1);
    huesoCuerpo.add(garraIzq, garraDer);

    const huesoAlaIzq = new THREE.Group();
    huesoAlaIzq.name = "AlaIzq";
    huesoAlaIzq.position.set(-0.48, 0.05, 0.08);
    const geoAla = new THREE.BoxGeometry(0.2, 0.78, 0.44);
    const meshAlaIzq = new THREE.Mesh(geoAla, matPlumasOscuras);
    meshAlaIzq.position.set(-0.06, -0.24, 0);
    meshAlaIzq.rotation.z = 0.18;
    huesoAlaIzq.add(meshAlaIzq);
    huesoCuerpo.add(huesoAlaIzq);

    const huesoAlaDer = new THREE.Group();
    huesoAlaDer.name = "AlaDer";
    huesoAlaDer.position.set(0.48, 0.05, 0.08);
    const meshAlaDer = new THREE.Mesh(geoAla, matPlumasOscuras);
    meshAlaDer.position.set(0.06, -0.24, 0);
    meshAlaDer.rotation.z = -0.18;
    huesoAlaDer.add(meshAlaDer);
    huesoCuerpo.add(huesoAlaDer);

    const huesoCuello = new THREE.Group();
    huesoCuello.name = "Cuello";
    huesoCuello.position.set(0, 0.34, 0);
    huesoCuerpo.add(huesoCuello);

    const huesoCabeza = new THREE.Group();
    huesoCabeza.name = "Cabeza";
    huesoCabeza.position.set(0, 0.32, 0);
    huesoCuello.add(huesoCabeza);

    const geoCabeza = new THREE.SphereGeometry(0.46, 28, 28);
    const meshCabeza = new THREE.Mesh(geoCabeza, matPlumasOscuras);
    huesoCabeza.add(meshCabeza);

    const geoOjo = new THREE.SphereGeometry(0.11, 18, 18);
    const ojoIzq = new THREE.Mesh(geoOjo, matBlanco);
    ojoIzq.position.set(-0.16, 0.09, 0.38);
    const ojoDer = new THREE.Mesh(geoOjo, matBlanco);
    ojoDer.position.set(0.16, 0.09, 0.38);
    huesoCabeza.add(ojoIzq, ojoDer);

    const geoPupila = new THREE.SphereGeometry(0.058, 14, 14);
    const pupilaIzqMesh = new THREE.Mesh(geoPupila, matPupila);
    pupilaIzqMesh.position.set(-0.16, 0.09, 0.47);
    const pupilaDerMesh = new THREE.Mesh(geoPupila, matPupila);
    pupilaDerMesh.position.set(0.16, 0.09, 0.47);
    huesoCabeza.add(pupilaIzqMesh, pupilaDerMesh);

    const geoPicoSup = new THREE.ConeGeometry(0.16, 0.38, 18);
    geoPicoSup.rotateX(Math.PI * 0.55);
    const meshPicoSup = new THREE.Mesh(geoPicoSup, matPicoDorado);
    meshPicoSup.position.set(0, -0.02, 0.52);
    huesoCabeza.add(meshPicoSup);

    const huesoMandibula = new THREE.Group();
    huesoMandibula.name = "Mandibula";
    huesoMandibula.position.set(0, -0.1, 0.38);
    huesoCabeza.add(huesoMandibula);

    const geoPicoInf = new THREE.ConeGeometry(0.13, 0.28, 16);
    geoPicoInf.rotateX(Math.PI * 0.48);
    const meshPicoInf = new THREE.Mesh(geoPicoInf, matPicoDorado);
    meshPicoInf.position.set(0, -0.02, 0.13);
    huesoMandibula.add(meshPicoInf);

    const geoLengua = new THREE.BoxGeometry(0.1, 0.025, 0.18);
    const meshLengua = new THREE.Mesh(geoLengua, matInteriorBoca);
    meshLengua.position.set(0, 0.015, 0.11);
    huesoMandibula.add(meshLengua);

    const s = stageRefs.current;
    s.huesoCuerpo = huesoCuerpo;
    s.huesoCuello = huesoCuello;
    s.huesoCabeza = huesoCabeza;
    s.huesoMandibula = huesoMandibula;
    s.huesoAlaIzq = huesoAlaIzq;
    s.huesoAlaDer = huesoAlaDer;
    s.pupilaIzqMesh = pupilaIzqMesh;
    s.pupilaDerMesh = pupilaDerMesh;

    return grupoRaiz;
  }

  function acoplarModeloMeshyGLB(gltfScene) {
    const s = stageRefs.current;
    s.mallasDeformables = [];

    gltfScene.traverse((node) => {
      if (node.isMesh && node.geometry) {
        node.geometry.computeVertexNormals();
        const posAttr = node.geometry.attributes.position;
        if (posAttr && posAttr.array) {
          node.userData.basePositions = new Float32Array(posAttr.array);
          s.mallasDeformables.push(node);
        }

        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.forEach((mat) => {
          if (!mat) return;
          if (mat.map) {
            mat.map.colorSpace = THREE.SRGBColorSpace;
            mat.map.anisotropy = 4;
            mat.map.needsUpdate = true;
          }
          mat.vertexColors = Boolean(!mat.map && node.geometry.attributes.color);
          mat.side = THREE.FrontSide;
          mat.roughness = 0.56;
          mat.metalness = 0.04;
          mat.needsUpdate = true;
        });
      }
    });

    const box = new THREE.Box3().setFromObject(gltfScene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetScale = 1.82 / maxDim;
    gltfScene.scale.setScalar(targetScale);

    const boxScaled = new THREE.Box3().setFromObject(gltfScene);
    const centerScaled = new THREE.Vector3();
    boxScaled.getCenter(centerScaled);

    gltfScene.position.x = -centerScaled.x;
    gltfScene.position.z = -centerScaled.z;
    // Plant the bottom of the sneakers cleanly on the pedestal (y = -0.89)
    gltfScene.position.y = -0.89 - boxScaled.min.y;

    const grupoRaiz = new THREE.Group();
    grupoRaiz.add(gltfScene);

    s.huesoCuerpo = grupoRaiz;
    s.huesoCuello = null;
    s.huesoCabeza = null;
    s.huesoMandibula = null;
    s.huesoAlaIzq = null;
    s.huesoAlaDer = null;
    s.pupilaIzqMesh = null;
    s.pupilaDerMesh = null;

    return grupoRaiz;
  }

  function cargarModeloMeshy(gen = "hombre") {
    const s = stageRefs.current;
    if (!s.escena3D) return;
    s.generoActual = gen;
    s.peticionCargaId += 1;
    const reqActual = s.peticionCargaId;
    setCargandoModelo(true);

    const archivoMeshy = gen === "mujer" ? MESHY_GLB_MUJER : MESHY_GLB_HOMBRE;
    const nombreCorto =
      gen === "mujer"
        ? "Meshy_AI_GAM_Falcon_Mascot_1105201456_texture.glb"
        : "Meshy_AI_Blue_Falcon_Mascot_1105201526_texture.glb";
    setNombreArchivoActivo(nombreCorto);

    if (s.modeloActualHalcon) {
      s.escena3D.remove(s.modeloActualHalcon);
      s.modeloActualHalcon = null;
      s.mallasDeformables = [];
    }

    const loader = new GLTFLoader();
    loader.load(
      archivoMeshy,
      (gltf) => {
        if (!s.escena3D || reqActual !== s.peticionCargaId) return;
        let tieneMallas = false;
        gltf.scene.traverse((ch) => {
          if (ch.isMesh) tieneMallas = true;
        });
        if (tieneMallas) {
          if (s.modeloActualHalcon) {
            s.escena3D.remove(s.modeloActualHalcon);
          }
          const meshyGroup = acoplarModeloMeshyGLB(gltf.scene);
          s.modeloActualHalcon = meshyGroup;
          s.escena3D.add(meshyGroup);
          setCargandoModelo(false);
        }
      },
      undefined,
      () => {
        if (!s.escena3D || reqActual !== s.peticionCargaId) return;
        const baseArticulada = construirMallaArticuladaHalcon(gen);
        s.modeloActualHalcon = baseArticulada;
        s.escena3D.add(baseArticulada);
        setCargandoModelo(false);
      }
    );
  }

  useEffect(() => {
    const s = stageRefs.current;
    s.estadoAnimacionActual = animState;
  }, [animState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const s = stageRefs.current;

    const escena3D = new THREE.Scene();
    const relojThree = new THREE.Clock();
    s.escena3D = escena3D;
    s.relojThree = relojThree;

    const ancho = canvas.clientWidth || 420;
    const alto = canvas.clientHeight || 380;
    const camara3D = new THREE.PerspectiveCamera(36, ancho / alto, 0.1, 100);
    camara3D.position.set(0, 0.04, 3.15);
    camara3D.lookAt(0, 0.0, 0);
    s.camara3D = camara3D;

    const renderizador3D = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderizador3D.outputColorSpace = THREE.SRGBColorSpace;
    renderizador3D.toneMapping = THREE.ACESFilmicToneMapping;
    renderizador3D.toneMappingExposure = 1.08;
    renderizador3D.setSize(ancho, alto, false);
    renderizador3D.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    s.renderizador3D = renderizador3D;

    // Iluminación de estudio limpia y balanceada para resaltar las texturas HD del Halcón
    const luzHemisferica = new THREE.HemisphereLight(0xffffff, 0x334155, 1.55);
    escena3D.add(luzHemisferica);

    const luzAmbiental = new THREE.AmbientLight(0xffffff, 1.15);
    escena3D.add(luzAmbiental);

    const luzPrincipal = new THREE.DirectionalLight(0xfffdf5, 1.35);
    luzPrincipal.position.set(1.8, 2.8, 4.2);
    escena3D.add(luzPrincipal);

    const luzRellenoIzq = new THREE.DirectionalLight(0xe0f2fe, 0.75);
    luzRellenoIzq.position.set(-2.5, 1.2, 3.0);
    escena3D.add(luzRellenoIzq);

    const luzContraSuave = new THREE.PointLight(0x38bdf8, 0.45, 8);
    luzContraSuave.position.set(0, 1.5, -2.2);
    escena3D.add(luzContraSuave);

    // Pedestal institucional ITGAM
    const geoBase = new THREE.CylinderGeometry(0.68, 0.78, 0.1, 40);
    const matBase = new THREE.MeshStandardMaterial({
      color: 0x0f2347,
      roughness: 0.32,
      metalness: 0.45
    });
    const meshBase = new THREE.Mesh(geoBase, matBase);
    meshBase.position.set(0, -0.94, 0);
    escena3D.add(meshBase);

    const geoAro = new THREE.TorusGeometry(0.7, 0.018, 12, 48);
    geoAro.rotateX(Math.PI / 2);
    const matAro = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.25,
      metalness: 0.65
    });
    const meshAro = new THREE.Mesh(geoAro, matAro);
    meshAro.position.set(0, -0.89, 0);
    escena3D.add(meshAro);

    cargarModeloMeshy("hombre");

    const actualizarCoordenadasMirada = (clientX, clientY) => {
      const normX = (clientX / window.innerWidth) * 2 - 1;
      const normY = (clientY / window.innerHeight) * 2 - 1;
      s.punteroRaton3D.objetivoX = Math.max(-1, Math.min(1, normX));
      s.punteroRaton3D.objetivoY = Math.max(-1, Math.min(1, normY));
      setMiradaTexto(
        `X:${s.punteroRaton3D.objetivoX.toFixed(2)} Y:${(-s.punteroRaton3D.objetivoY).toFixed(2)}`
      );
    };

    const onMouseMove = (evento) => {
      actualizarCoordenadasMirada(evento.clientX, evento.clientY);
    };

    const onTouchMove = (evento) => {
      if (evento.touches && evento.touches.length > 0) {
        actualizarCoordenadasMirada(evento.touches[0].clientX, evento.touches[0].clientY);
      }
    };

    const onResize = () => {
      if (!canvas || !s.renderizador3D || !s.camara3D) return;
      const w = canvas.clientWidth || 420;
      const h = canvas.clientHeight || 380;
      s.camara3D.aspect = w / h;
      s.camara3D.updateProjectionMatrix();
      s.renderizador3D.setSize(w, h, false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize", onResize);

    let reqId = null;
    const animar = () => {
      reqId = requestAnimationFrame(animar);
      relojThree.getDelta();
      const tiempo = relojThree.getElapsedTime();

      s.punteroRaton3D.x += (s.punteroRaton3D.objetivoX - s.punteroRaton3D.x) * 0.09;
      s.punteroRaton3D.y += (s.punteroRaton3D.objetivoY - s.punteroRaton3D.y) * 0.09;

      const volumenVoz = obtenerVolumenLipSync0a255(tiempo);
      setLipSyncValor(volumenVoz);

      const objetivoPico = (volumenVoz / 255) * 1.0;
      s.aperturaPicoActual += (objetivoPico - s.aperturaPicoActual) * 0.35;

      // Deformación esquelética suave sobre la malla 3D GLB (pies fijos, giro de cabeza y torso, y apertura del pico)
      if (s.mallasDeformables && s.mallasDeformables.length > 0) {
        const yawMax = s.punteroRaton3D.x * 0.42;
        const pitchMax = s.punteroRaton3D.y * 0.22;
        const respira = Math.sin(tiempo * 2.4) * 0.012;
        const hablaPulso =
          s.estadoAnimacionActual === "Talking" || volumenVoz > 10
            ? Math.sin(tiempo * 11.0) * 0.014 * (0.4 + s.aperturaPicoActual)
            : 0;

        for (let m = 0; m < s.mallasDeformables.length; m++) {
          const mesh = s.mallasDeformables[m];
          const base = mesh.userData.basePositions;
          const posAttr = mesh.geometry.attributes.position;
          if (!base || !posAttr) continue;
          const arr = posAttr.array;
          const count = posAttr.count;

          for (let i = 0; i < count; i++) {
            const idx = i * 3;
            let x = base[idx];
            let y = base[idx + 1];
            let z = base[idx + 2];

            // Peso de articulación vertical:
            // y <= -0.35 (piernas y tenis) -> 0 (plantados firmes en el pedestal)
            // -0.35 < y <= 0.16 (torso y brazos cruzados) -> giro gradual + respiración
            // y > 0.16 (cuello y cabeza) -> giro completo de mirada 3D
            let wTorso = 0;
            if (y > -0.35) {
              wTorso = Math.min(1.0, (y + 0.35) / 0.51);
              wTorso = wTorso * wTorso * (3 - 2 * wTorso);
            }

            let wCabeza = 0;
            if (y > 0.14) {
              wCabeza = Math.min(1.0, (y - 0.14) / 0.18);
              wCabeza = wCabeza * wCabeza * (3 - 2 * wCabeza);
            }

            // Respiración en pecho y hombros
            if (y > -0.15 && y < 0.25) {
              const wResp = Math.sin(((y + 0.15) / 0.4) * Math.PI);
              y += respira * wResp;
              z += respira * 0.6 * wResp;
            }

            // Lip-Sync en la zona del pico / mandíbula inferior (cuando Deepgram habla)
            if (s.aperturaPicoActual > 0.01 && z > 0.05 && y > 0.16 && y < 0.34 && x > -0.1 && x < 0.18) {
              const dxPico = (x - 0.06) / 0.11;
              const dyPico = (y - 0.245) / 0.075;
              const dist2 = dxPico * dxPico + dyPico * dyPico;
              if (dist2 < 1.0) {
                const wPico = (1.0 - dist2) * s.aperturaPicoActual;
                if (y < 0.26) {
                  // Mandíbula inferior baja al hablar
                  y -= wPico * 0.048;
                  z += wPico * 0.022;
                } else {
                  // Parte superior del pico sube ligeramente
                  y += wPico * 0.018;
                }
              }
            }

            const yaw = yawMax * (0.32 * wTorso + 0.68 * wCabeza);
            const pitch = (pitchMax + hablaPulso) * (0.22 * wTorso + 0.78 * wCabeza);

            if (Math.abs(yaw) > 0.0001 || Math.abs(pitch) > 0.0001) {
              const pivotY = 0.15;
              const dy = y - pivotY;
              // Pitch alrededor del eje X en pivotY
              const cosP = Math.cos(pitch);
              const sinP = Math.sin(pitch);
              const yPitch = pivotY + dy * cosP + z * sinP;
              const zPitch = -dy * sinP + z * cosP;
              y = yPitch;
              z = zPitch;

              // Yaw alrededor del eje Y
              const cosY = Math.cos(yaw);
              const sinY = Math.sin(yaw);
              const xYaw = x * cosY + z * sinY;
              const zYaw = -x * sinY + z * cosY;
              x = xYaw;
              z = zYaw;
            }

            arr[idx] = x;
            arr[idx + 1] = y;
            arr[idx + 2] = z;
          }
          posAttr.needsUpdate = true;
        }
      } else {
        // Respaldo articulado si no hay malla deformable
        if (s.huesoCuello) {
          s.huesoCuello.rotation.y = s.punteroRaton3D.x * 0.35;
          s.huesoCuello.rotation.x = s.punteroRaton3D.y * 0.18;
        }
        if (s.huesoCabeza) {
          s.huesoCabeza.rotation.y = s.punteroRaton3D.x * 0.45;
          s.huesoCabeza.rotation.x = s.punteroRaton3D.y * 0.28;
        }
        if (s.huesoMandibula) {
          const rotacionObjetivoPico = (volumenVoz / 255) * 0.62;
          s.huesoMandibula.rotation.x +=
            (rotacionObjetivoPico - s.huesoMandibula.rotation.x) * 0.35;
        }
      }

      renderizador3D.render(escena3D, camara3D);
    };

    animar();

    return () => {
      if (reqId) cancelAnimationFrame(reqId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
      renderizador3D.dispose();
    };
  }, []);

  const handleSelectModel = (nuevoGenero) => {
    setGenero(nuevoGenero);
    cargarModeloMeshy(nuevoGenero);
  };

  const handleCanvasClick = () => {
    const saludo3D =
      genero === "mujer"
        ? "¡Hola compañero del I, T, G, A, M! Soy la Halcón Peregrina en 3D. Estoy lista para ayudarte con todos los eventos y transmisiones en vivo."
        : "¡Qué onda comunidad tecnológica! Soy el Halcón Peregrino en 3D del I, T, G, A, M. Mueve tu cursor o tu dedo en la pantalla y verás cómo te sigo con la vista de halcón.";
    speakSalvitaText(saludo3D, true, true);
  };

  const isTalking = animState === "Talking" || lipSyncValor > 10;

  return (
    <div className="lg:col-span-5 flex flex-col gap-5">
      {/* TARJETA DEL ESCENARIO 3D INTERACTIVO (MODELOS MESHY .GLB) */}
      <div
        id="contenedor-escenario-3d"
        className="bg-gradient-to-b from-[#0b1936] via-[#10254c] to-[#0a382e] border-2 border-emerald-400/50 rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col justify-between relative overflow-hidden"
      >
        {/* Encabezado del Escenario 3D */}
        <div className="flex items-center justify-between gap-2 flex-wrap z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs sm:text-sm font-extrabold">
              <span>🦅 Mascota Oficial 3D HD (.GLB)</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white mt-1.5">
              Avatar 3D del Halcón ITGAM
            </h2>
          </div>
          <span
            id="badge-estado-mixer"
            className={
              isTalking
                ? "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold bg-amber-500/30 text-amber-200 border border-amber-300"
                : "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
            }
          >
            {isTalking ? "🗣️ Voz Deepgram: HABLANDO" : "🟢 Estado: EN LÍNEA"}
          </span>
        </div>

        {/* LIENZO 3D TRANSPARENTE (<canvas>) ADAPTABLE A MÓVIL Y PC */}
        <div className="canvas-3d-wrapper relative w-full h-[340px] sm:h-[380px] lg:h-[410px] my-3 rounded-2xl overflow-hidden border border-white/15 bg-slate-950/40 flex items-center justify-center">
          <canvas
            id="halcon-3d-canvas"
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="w-full h-full block cursor-pointer touch-pan-y"
            title="Haz clic para escuchar mi voz Deepgram o mueve el ratón para que te siga con la mirada"
          ></canvas>

          {cargandoModelo && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs pointer-events-none">
              <div className="px-4 py-2 rounded-xl bg-slate-900 border border-emerald-400/40 text-emerald-300 text-xs sm:text-sm font-extrabold">
                🦅 Cargando modelo 3D HD (.GLB)...
              </div>
            </div>
          )}

          {/* Telemetría en vivo con letra más grande y legible */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-950/85 border border-white/15 text-xs sm:text-sm text-slate-200 pointer-events-none">
            <div className="flex items-center gap-1.5">
              <span>👀 Mirada 3D:</span>
              <strong id="telemetria-mirada" className="text-amber-300 font-bold">
                {miradaTexto}
              </strong>
            </div>
            <div className="flex items-center gap-2">
              <span>🎙️ Deepgram:</span>
              <div className="w-20 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-600">
                <div
                  id="barra-lipsync-nivel"
                  className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-75"
                  style={{ width: `${Math.min(100, Math.round((lipSyncValor / 255) * 100))}%` }}
                ></div>
              </div>
              <strong id="texto-lipsync-valor" className="text-emerald-300 font-mono">
                {lipSyncValor}
              </strong>
            </div>
          </div>
        </div>

        {/* Botones grandes para alternar entre los 2 modelos Meshy .GLB (Hombre y Mujer) */}
        <div className="space-y-2.5 z-10">
          <div className="flex items-center justify-between text-xs sm:text-sm text-blue-100 font-semibold flex-wrap gap-1">
            <span className="truncate max-w-full">
              Modelo activo:{" "}
              <strong id="nombre-archivo-glb" className="text-amber-300 font-mono">
                {nombreArchivoActivo}
              </strong>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              id="btn-halcon-hombre"
              type="button"
              onClick={() => handleSelectModel("hombre")}
              className={`modelo-3d-btn ${
                genero === "hombre" ? "activo" : ""
              } px-4 py-3 rounded-2xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition cursor-pointer`}
            >
              <span>🦅 Halcón Hombre</span>
            </button>
            <button
              id="btn-halcon-mujer"
              type="button"
              onClick={() => handleSelectModel("mujer")}
              className={`modelo-3d-btn ${
                genero === "mujer" ? "activo" : ""
              } px-4 py-3 rounded-2xl text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition cursor-pointer`}
            >
              <span>🦅 Halcón Mujer</span>
            </button>
          </div>
        </div>
      </div>

      {/* TARJETA DE PUBLICACIONES DE FACEBOOK DEL ITGAM (DENTRO DE LA MISMA PÁGINA) */}
      <div className="bg-slate-900 border-2 border-blue-500/35 rounded-3xl p-4 sm:p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-blue-400">
            📘 Noticias y Facebook Oficial ITGAM
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-extrabold">
            🔄 Sincronizado en Vivo
          </span>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">
          Consulta las publicaciones, eventos y transmisiones de la página oficial de{" "}
          <strong>Facebook ITGAM</strong> directamente aquí sin salir a otra pestaña:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            id="btn-fb-rss"
            type="button"
            onClick={onTriggerFbRss}
            className="py-3 px-4 rounded-2xl bg-[#0d6e52] hover:bg-emerald-600 text-white font-extrabold text-sm sm:text-base shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>📡 1. Leer Noticias + Voz</span>
          </button>
          <button
            id="btn-fb-plugin"
            type="button"
            onClick={onTriggerFbPlugin}
            className="py-3 px-4 rounded-2xl bg-[#1877F2] hover:bg-[#166fe5] text-white font-extrabold text-sm sm:text-base shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>📘 2. Abrir Facebook Aquí</span>
          </button>
        </div>
      </div>
    </div>
  );
}
