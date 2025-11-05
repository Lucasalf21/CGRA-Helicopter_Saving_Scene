import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCone
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
 */
export class MyTruncatedCone extends CGFobject {
    constructor(scene, slices, stacks, percentage) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.percentage = 1 - percentage;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        var ang = 0;
        var alphaAng = (2 * Math.PI) / this.slices;

        for (var i = 0; i <= this.slices; i++) {
            // Base vertex
            this.vertices.push(Math.cos(ang), 0, -Math.sin(ang));
            this.normals.push(Math.cos(ang), Math.cos(Math.PI / 4.0), -Math.sin(ang));
            this.texCoords.push(i / this.slices, 1); // base vertex (v=1)

            // Top vertex
            this.vertices.push(Math.cos(ang) * this.percentage, this.percentage, -Math.sin(ang) * this.percentage);
            this.normals.push(Math.cos(ang) * this.percentage, Math.cos(Math.PI / 4.0) * this.percentage, -Math.sin(ang) * this.percentage);
            this.texCoords.push(i / this.slices, 0); // top vertex (v=0)

            ang += alphaAng;
        }

        for (let i = 0; i < this.slices; i++) {
            let base = i * 2;
            // First triangle of the quad
            this.indices.push(base, base + 1, base + 2);
            this.indices.push(base, base + 2, base + 1);
            // Second triangle of the quad
            this.indices.push(base + 1, base + 2, base + 3);
            this.indices.push(base + 1, base + 3, base + 2);
        }

        const topCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, this.percentage, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0.5);

        // Create triangles for the top base
        for (let i = 0; i < this.slices; i++) {
            // Each top vertex is at index 2*i+1
            let next = (i + 1) % this.slices;
            let top1 = 2 * i + 1;
            let top2 = 2 * next + 1;
            this.indices.push(topCenterIndex, top1, top2);
            this.indices.push(topCenterIndex, top2, top1);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * Called when user interacts with GUI to change object's complexity.
     * @param {integer} complexity - changes number of slices
     */
    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity); // Complexity varies 0-1, so slices vary 3-12

        // Reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}


