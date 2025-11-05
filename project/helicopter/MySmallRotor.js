import { CGFobject } from '../../lib/CGF.js';
import { MySphere } from '../shapes/MySphere.js';
import { MyCylinder } from '../shapes/MyCylinder.js';
import { MyUnitCube } from '../shapes/MyUnitCube.js';

export class MySmallRotor extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.initBuffers();

        this.blade = new MyCylinder(this.scene, 4, 10);
    }

    enableNormalViz() {
        this.blade.enableNormalViz();
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.75);
        this.scene.scale(0.08, 0.08, 1.5);
        this.blade.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, 0.75, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.scale(0.08, 0.08, 1.5);
        this.blade.display();
        this.scene.popMatrix();
    }
}