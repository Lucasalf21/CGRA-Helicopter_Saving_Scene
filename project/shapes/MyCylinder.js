import {CGFobject} from '../../lib/CGF.js'

export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks; 
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        let subslice = 2 * Math.PI / this.slices;
        let substack = 1 / this.stacks;
        let currentStack = 0;

        // Generate vertices, normals, and texCoords for the sides
        while (currentStack <= 1) {
            let currentSlice = 0;
            let v = currentStack; // v goes from 0 (bottom) to 1 (top)

            for (let i = 0; i < this.slices; i++) {
                let x = Math.cos(currentSlice);
                let y = Math.sin(currentSlice);
                this.vertices.push(x, y, currentStack);
                this.normals.push(x, y, 0);
                this.texCoords.push(i / this.slices, v);
                currentSlice += subslice;
            }
            currentStack += substack;
        }

        // Generate indices for the sides
        for (let stack = 1; stack <= this.stacks; stack++) {
            let increment = (stack - 1) * this.slices;

            for (let i = 0; i < this.slices; i++) {
                this.indices.push(i + increment,
                    (1 + i) % this.slices + increment,
                    this.slices + ((1 + i) % this.slices + increment));

                this.indices.push(this.slices + ((1 + i) % this.slices) + increment,
                    this.slices + i + increment,
                    i + increment);
            }
        }

        // Add vertices, normals, and texCoords for the top and bottom centers
        let bottomCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0); // Bottom center
        this.normals.push(0, 0, -1);
        this.texCoords.push(0.5, 0.5);

        let topCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 1); // Top center
        this.normals.push(0, 0, 1);
        this.texCoords.push(0.5, 0.5);

        // Generate indices and texCoords for the bottom face
        for (let i = 0; i < this.slices; i++) {
            this.indices.push(bottomCenterIndex,
                (i + 1) % this.slices,
                i);

            // Bottom face texCoords (map as a circle)
            let angle = i * subslice;
            let angleNext = ((i + 1) % this.slices) * subslice;
            // For each rim vertex, approximate as if they are at z=0
            if (i === 0) {
                for (let j = 0; j < this.slices; j++) {
                    let x = Math.cos(j * subslice);
                    let y = Math.sin(j * subslice);
                    this.texCoords[j * 2] = 0.5 + 0.5 * x;
                    this.texCoords[j * 2 + 1] = 0.5 - 0.5 * y;
                }
            }
        }

        // Generate indices and texCoords for the top face
        let topOffset = this.slices * this.stacks;
        for (let i = 0; i < this.slices; i++) {
            this.indices.push(topCenterIndex,
                topOffset + i,
                topOffset + (i + 1) % this.slices);

            // Top face texCoords (map as a circle)
            if (i === 0) {
                for (let j = 0; j < this.slices; j++) {
                    let x = Math.cos(j * subslice);
                    let y = Math.sin(j * subslice);
                    let idx = (topOffset + j) * 2;
                    this.texCoords[idx] = 0.5 + 0.5 * x;
                    this.texCoords[idx + 1] = 0.5 - 0.5 * y;
                }
            }
        }

        // The defined indices (and corresponding vertices)
        // will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

