import { CGFobject } from "../../lib/CGF.js";

export class MyDonut extends CGFobject {
    /**
     * @constructor
     * @param {CGFscene} scene - Reference to the scene object
     * @param {number} innerRadius - Radius of the inner circle
     * @param {number} outerRadius - Radius of the outer circle
     * @param {number} slices - Number of divisions around the donut
     * @param {number} stacks - Number of divisions along the tube
     */
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;

        this.initBuffers();
    }

    initBuffers() {
        this.outerRadius = 1;
        this.innerRadius = 0.35;
        
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const thetaStep = (2 * Math.PI) / this.slices;
        const phiStep = (2 * Math.PI) / this.stacks;

        for (let i = 0; i <= this.slices; i++) {
            const theta = i * thetaStep;
            const cosTheta = Math.cos(theta);
            const sinTheta = Math.sin(theta);

            for (let j = 0; j <= this.stacks; j++) {
                const phi = j * phiStep;
                const cosPhi = Math.cos(phi);
                const sinPhi = Math.sin(phi);

                // Calculate vertex position
                const x = (this.outerRadius + this.innerRadius * cosPhi) * cosTheta;
                const y = (this.outerRadius + this.innerRadius * cosPhi) * sinTheta;
                const z = this.innerRadius * sinPhi;

                this.vertices.push(x, y, z);

                // Calculate normal
                const nx = cosPhi * cosTheta;
                const ny = cosPhi * sinTheta;
                const nz = sinPhi;
                this.normals.push(nx, ny, nz);

                // Texture coordinates
                const u = i / this.slices;
                const v = j / this.stacks;
                this.texCoords.push(u, v);
            }
        }

        for (let i = 0; i < this.slices; i++) {
            for (let j = 0; j < this.stacks; j++) {
                const a = i * (this.stacks + 1) + j;
                const b = (i + 1) * (this.stacks + 1) + j;
                const c = a + 1;
                const d = b + 1;

                // Front face
                this.indices.push(a, b, c);
                this.indices.push(c, b, d);

                // Back face (reversed winding order)
                this.indices.push(a, c, b);
                this.indices.push(c, d, b);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}