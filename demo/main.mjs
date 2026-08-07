import * as THREE from 'three';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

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
        textMesh.rotation.y += 0.01; // optional rotation
        renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(animate);
}

render_text()

let render_lines = () => {
    const line_elem = document.getElementById("line");
    const line_width = line_elem.clientWidth;
    const line_height = line_elem.clientHeight;

    // create scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, line_width / line_height, 0.1, 1000);

    // create renderer and add to line container
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(line_width, line_height);
    line_elem.appendChild(renderer.domElement);

    // create a simple line
    const material = new THREE.LineBasicMaterial({ color: 0x00aaaa });
    const pts = [];
    pts.push(new THREE.Vector3(-50, 0, 0));
    pts.push(new THREE.Vector3(50, 0, 0));

    const mat2 = new THREE.LineDashedMaterial({
        color: 0xaaaa00,
        scale: 1,
        gapSize: 5,
        dashSize: 10
    });
    const pts2 = [];
    pts2.push(new THREE.Vector3(0, -50, 0));
    pts2.push(new THREE.Vector3(0, 50, 0));

    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geometry, material);
    scene.add(line);

    const geometry2 = new THREE.BufferGeometry().setFromPoints(pts2);
    const line2 = new THREE.Line(geometry2, mat2);
    line2.computeLineDistances(); // need this line to make the line dashed
    scene.add(line2);

    camera.position.z = 100;

    function animate() {
        requestAnimationFrame(animate);
        renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(animate);
}

render_lines()

let render_model = async () => {
    const model_elem = document.getElementById("model");
    const elem_width = model_elem.clientWidth;
    const elem_height = model_elem.clientHeight;

    // create scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, elem_width / elem_height, 0.1, 1000);
    camera.position.z = 5;

    // create renderer and add to model container
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(elem_width, elem_height);
    model_elem.appendChild(renderer.domElement);

    // load the model
    const model_loader = new GLTFLoader();
    const gltf = await model_loader.loadAsync('models/shiba/scene.gltf');
    scene.add(gltf.scene);

    function animate() {
        gltf.scene.rotation.y += 0.01;
        renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(animate);
}

render_model()