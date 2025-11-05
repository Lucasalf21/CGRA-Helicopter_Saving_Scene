import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCone
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
 */
export class MyCone extends CGFobject {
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

        var ang = 0;
        var alphaAng = (2 * Math.PI) / this.slices;

        for (var i = 0; i <= this.slices; i++) {
            // Base vertices
            this.vertices.push(Math.cos(ang), 0, -Math.sin(ang));
            this.normals.push(Math.cos(ang), Math.cos(Math.PI / 4.0), -Math.sin(ang));

            // Texture coordinates for the base
            this.texCoords.push(i / this.slices, 1); // Spread u-coordinates evenly, v = 1 for the base

            // Indices for the base
            this.indices.push(i, (i + 1) % (this.slices + 1), this.slices + 1);

            ang += alphaAng;
        }

        // Apex vertex
        for (var i = 0; i <= this.slices; i++) {
            this.vertices.push(0, 1, 0);
            this.normals.push(0, 1, 0);
            this.texCoords.push(i/this.slices , 0); 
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


