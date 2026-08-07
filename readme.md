# threejs


## dependencies
- npm

## setup
### using npm
- note: need to use at least node v22
- `npm install --save three`
- `npm install --save-dev vite`

### cdn
```javascript
<script type="importmap">
{
    "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.185.1/examples/jsm/"
    }
}
</script>
```
- just need to care about the version and update to wanted version



### run
### npm
- `npx vite`

### python
- note: this only works for cdn version
- `python -m http.server`


## references
- https://threejs.org/manual

## assets
- https://sketchfab.com/3d-models/shiba-faef9fe5ace445e7b2989d1c1ece361c#download