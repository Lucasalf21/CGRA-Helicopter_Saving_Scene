import {CGFappearance, CGFobject} from '../../lib/CGF.js'

export class MyDoor extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        
        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient(1, 1, 1, 1.0);
        this.appearance.setDiffuse(1, 1, 1, 1.0);
        this.appearance.setSpecular(1, 1, 1, 1.0);
        this.appearance.setShininess(1.0);
        this.appearance.setTexture(texture);
        this.appearance.setTextureWrap("REPEAT", "REPEAT");

        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            -1, 0, 0,
            1, 0, 0,
            1, 2, 0,
            -1, 2, 0
        ];

        this.indices = [
            0, 1, 2,
            0, 2, 3
        ];

        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];

        this.texCoords = [
            0, 1,
            1, 1,
            1, 0,
            0, 0
        ];
        
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }

    display(){
        this.appearance.apply();
        super.display();
    }
}

