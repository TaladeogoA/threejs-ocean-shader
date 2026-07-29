import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import waterVertexShader from './shaders/water/vertex.glsl'
import waterFragmentShader from './shaders/water/fragment.glsl'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'

const rgbeLoader = new RGBELoader()

/**
 * Base
 */
// Debug
const gui = new GUI({ width: 340 })
const debugObject = {}

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Environment map
rgbeLoader.load('/textures/environmentMap/kloppenheim_07_puresky_2k.hdr', (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping
    scene.background = texture
    scene.environment = texture
})



/**
 * Water
 */
// Geometry
const waterGeometry = new THREE.PlaneGeometry(5, 5, 512, 512)

// Color
debugObject.depthColor = '#405263'
debugObject.surfaceColor = '#5c6d80'
debugObject.foamColor = '#d9d2cc'

// Material
const waterMaterial = new THREE.ShaderMaterial({
    vertexShader: waterVertexShader,
    fragmentShader: waterFragmentShader,
    side: THREE.DoubleSide,
    transparent: true,
    uniforms: {
        uTime: { value: 0 },

        uBigWavesElevation: { value: 0.1 },
        uBigWavesFrequency: { value: new THREE.Vector2(4, 1.8) },
        uBigWavesSpeed: { value: 0.75 },

        uSmallWavesElevation: { value: 0.15 },
        uSmallWavesFrequency: { value: 3 },
        uSmallWavesSpeed: { value: 0.2 },
        uSmallIterations: { value: 4 },

        uDepthColor: { value: new THREE.Color(debugObject.depthColor) },
        uSurfaceColor: { value: new THREE.Color(debugObject.surfaceColor) },
        uColorOffset: { value: 0.08 },
        uColorMultiplier: { value: 6 },

        uFoamColor: { value: new THREE.Color(debugObject.foamColor) },
        uFoamThreshold: { value: 0.06 },
        uFoamSoftness: { value: 0.12 },
        uFoamNoiseStrength: { value: 0.2 }
    }
})

// Debug
const uniforms = waterMaterial.uniforms

// Big waves
const bigWavesFolder = gui.addFolder('Big Waves')
bigWavesFolder.add(uniforms.uBigWavesElevation, 'value').min(0).max(1).step(0.01).name('uBigWavesElevation')
bigWavesFolder.add(uniforms.uBigWavesFrequency.value, 'x').min(0).max(10).step(0.01).name('uBigWavesFrequencyX')
bigWavesFolder.add(uniforms.uBigWavesFrequency.value, 'y').min(0).max(10).step(0.01).name('uBigWavesFrequencyY')
bigWavesFolder.add(uniforms.uBigWavesSpeed, 'value').min(0).max(4).step(0.01).name('uBigWavesSpeed')

// Colors
const colorsFolder = gui.addFolder('Colors')
colorsFolder.addColor(debugObject, 'depthColor').name('depthColor').onChange(() => {
    uniforms.uDepthColor.value.set(debugObject.depthColor)
})
colorsFolder.addColor(debugObject, 'surfaceColor').name('surfaceColor').onChange(() => {
    uniforms.uSurfaceColor.value.set(debugObject.surfaceColor)
})
colorsFolder.add(uniforms.uColorOffset, 'value').min(0).max(1).step(0.001).name('uColorOffset')
colorsFolder.add(uniforms.uColorMultiplier, 'value').min(0).max(10).step(0.001).name('uColorMultiplier')

// Small waves
const smallWavesFolder = gui.addFolder('Small Waves')
smallWavesFolder.add(uniforms.uSmallWavesElevation, 'value').min(0).max(1).step(0.001).name('uSmallWavesElevation')
smallWavesFolder.add(uniforms.uSmallWavesFrequency, 'value').min(0).max(30).step(0.001).name('uSmallWavesFrequency')
smallWavesFolder.add(uniforms.uSmallWavesSpeed, 'value').min(0).max(4).step(0.001).name('uSmallWavesSpeed')
smallWavesFolder.add(uniforms.uSmallIterations, 'value').min(0).max(5).step(1).name('uSmallIterations')

// Foam
const foamFolder = gui.addFolder('Foam')
foamFolder.addColor(debugObject, 'foamColor').name('foamColor').onChange(() => {
    uniforms.uFoamColor.value.set(debugObject.foamColor)
})
foamFolder.add(uniforms.uFoamThreshold, 'value').min(-0.2).max(0.4).step(0.001).name('uFoamThreshold')
foamFolder.add(uniforms.uFoamSoftness, 'value').min(0.001).max(0.3).step(0.001).name('uFoamSoftness')
foamFolder.add(uniforms.uFoamNoiseStrength, 'value').min(0).max(0.2).step(0.001).name('uFoamNoiseStrength')

// Mesh
const water = new THREE.Mesh(waterGeometry, waterMaterial)
water.rotation.x = - Math.PI * 0.5
scene.add(water)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(1, 1, 1)
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Update water
    waterMaterial.uniforms.uTime.value = elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()