import * as THREE from 'three';

// init the scene, renderer, camera
const canvas = document.getElementById("scenegraph");

function init_src() {
    const scene = new THREE.Scene();

    // const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);

    const aspect = canvas.clientWidth / canvas.clientHeight;
    const frustumSize = 100; // adjust to zoom in/out

    const camera = new THREE.OrthographicCamera(
        -frustumSize * aspect / 2,  // left
        frustumSize * aspect / 2,  // right
        frustumSize / 2,           // top
        -frustumSize / 2,           // bottom
        0.1,                       // near
        1000                       // far
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });

    return [scene, renderer, camera];
}
const [scene, renderer, camera] = init_src();

// set camera to look from top down
export function show_2D() {
    camera.position.set(0, 100, 0);
    camera.lookAt(0, 0, 0);
}

export function show_3D() {
    camera.position.set(0, 0, 100);
    camera.lookAt(0, 0, 0);
}

show_2D();

document.getElementById("2d-button").addEventListener("click", show_2D);
document.getElementById("3d-button").addEventListener("click", show_3D);

// add light
const light_color = 0xffffff;
const light_intensity = 1000;
const point_light = new THREE.PointLight(light_color, light_intensity);
point_light.position.set(0, 0, 0);
scene.add(point_light);

// form a sphere
const radius = 1;
const width_segments = 32;
const height_segments = 32;
const sphere_geom = new THREE.SphereGeometry(radius, width_segments, height_segments);

// generate solor system
const solar_system = new THREE.Object3D()

// generate a sun
const sun_mat = new THREE.MeshPhongMaterial({ emissive: 0xffff00 });
const sun = new THREE.Mesh(sphere_geom, sun_mat);
const sun_scale = 15;
sun.scale.set(sun_scale, sun_scale, sun_scale);
solar_system.add(sun);

// generate a earth and earth orbit
const earth_mat = new THREE.MeshPhongMaterial({ color: 0x0055ff, emissive: 0x003399 })
const earth = new THREE.Mesh(sphere_geom, earth_mat);
const earth_scale = 7;
earth.scale.set(earth_scale, earth_scale, earth_scale);

const earth_orbit = new THREE.Object3D()
earth_orbit.add(earth)
earth_orbit.position.set(sun_scale * 2.5, 0, 0);
solar_system.add(earth_orbit)

// generate a moon and moon orbit
const moon_mat = new THREE.MeshPhongMaterial({ color: 0xaaaaaa, emissive: 0x555555 });
const moon = new THREE.Mesh(sphere_geom, moon_mat);
const moon_scale = 3;
moon.scale.set(moon_scale, moon_scale, moon_scale);

const moon_orbit = new THREE.Object3D()
moon_orbit.position.set(earth_scale * 2, 0, 0);
moon_orbit.add(moon)
earth_orbit.add(moon_orbit)

scene.add(solar_system);

// render
function resizeRendererToDisplaySize(renderer) {
    const canvas = renderer.domElement;
    const pixelRatio = window.devicePixelRatio;
    const width = Math.floor(canvas.clientWidth * pixelRatio);
    const height = Math.floor(canvas.clientHeight * pixelRatio);
    const needResize = canvas.width !== width || canvas.height !== height;
    if (needResize) {
        renderer.setSize(width, height, false);
    }
    return needResize;
}

function animate(time) {
    solar_system.rotation.y = time / 1000;
    earth_orbit.rotation.y = time / 500;
    moon_orbit.rotation.y = time / 250;

    if (resizeRendererToDisplaySize(renderer)) {
        camera.aspect = renderer.domElement.clientWidth / renderer.domElement.clientHeight;
        camera.updateProjectionMatrix();
    }
    renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);