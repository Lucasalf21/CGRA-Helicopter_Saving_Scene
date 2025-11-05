import {CGFobject} from '../../lib/CGF.js';
/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            // +X face
            0.5, -0.5, -0.5,
            0.5, -0.5, 0.5,
            0.5, 0.5, 0.5,
            0.5, 0.5, -0.5,

            // -X face
            -0.5, -0.5, 0.5,
            -0.5, -0.5, -0.5,
            -0.5, 0.5, -0.5,
            -0.5, 0.5, 0.5,

            // +Y face
            -0.5, 0.5, 0.5,
            0.5, 0.5, 0.5,
            0.5, 0.5, -0.5,
            -0.5, 0.5, -0.5,

            // -Y face
            -0.5, -0.5, -0.5,
            0.5, -0.5, -0.5,
            0.5, -0.5, 0.5,
            -0.5, -0.5, 0.5,

            // +Z face
            -0.5, -0.5, 0.5,
            0.5, -0.5, 0.5,
            0.5, 0.5, 0.5,
            -0.5, 0.5, 0.5,

            // -Z face
            0.5, -0.5, -0.5,
            -0.5, -0.5, -0.5,
            -0.5, 0.5, -0.5,
            0.5, 0.5, -0.5
        ];

        this.normals = [
            // +X
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,

            // -X
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,

            // +Y
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,

            // -Y
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,

            // +Z
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,

            // -Z
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1
        ];

        this.indices = [
            // +X
            0, 2, 1,
            0, 3, 2,

            // -X
            4, 6, 5,
            4, 7, 6,

            // +Y
            8, 9, 10,
            8, 10,11,

            // -Y
            12,13,14,
            12,14,15,

            // +Z
            16,17,18,
            16,18,19,

            // -Z
            20,21,22,
            20,22,23
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}

