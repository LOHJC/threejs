import * as THREE from 'three';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';

let render_cube = () => {
    const renderer_elem = document.getElementById("renderer");
    const renderer_width = renderer_elem.clientWidth;
    const renderer_height = renderer_elem.clientHeight;

    // create scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, renderer_width / renderer_height, 0.1, 1000);

    // create renderer and add renderer to renderer container
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(renderer_width, renderer_height);
    renderer_elem.appendChild(renderer.domElement);

    // for the cube geometry and mesh
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const cube = new THREE.Mesh(geometry, material);

    // add to scene and adjust camera
    scene.add(cube);
    camera.position.z = 5;

    function animate(time) {
        cube.rotation.x = time / 500;
        cube.rotation.y = time / 1000;

        renderer.render(scene, camera);

    }
    renderer.setAnimationLoop(animate);

}

render_cube()

let render_text = async () => {
    const text_elem = document.getElementById("text");
    const text_width = text_elem.clientWidth;
    const text_height = text_elem.clientHeight;

    // create scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, text_width / text_height, 0.1, 1000);

    // create renderer and add to text container
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(text_width, text_height);
    text_elem.appendChild(renderer.domElement);

    // load font and form text geom
    const loader = new FontLoader();
    const font = await loader.loadAsync('fonts/helvetiker_regular.typeface.json');

    const textGeo = new TextGeometry('Hello!', {
        font: font,
        size: 10,
        depth: 1
    });

    // center the text
    textGeo.center();

    // for the mesh and add to scene
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const textMesh = new THREE.Mesh(textGeo, material);
    scene.add(textMesh);

    camera.position.z = 100;



    function animate() {
        requestAnimationFrame(animate);
        textMesh.rotation.y += 0.01; // optional rotation
        renderer.render(scene, camera);
    }
    animate();
}

render_text()