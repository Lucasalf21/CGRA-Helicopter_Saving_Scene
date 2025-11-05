import { CGFobject } from '../../lib/CGF.js';
import { MySphere } from '../shapes/MySphere.js';
import { MyCylinder } from '../shapes/MyCylinder.js';
import { MyUnitCube } from '../shapes/MyUnitCube.js';

export class MyBigRotor extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.initBuffers();

        this.rotor = new MySphere(this.scene, 8, 4);
        this.bladeHolder = new MyCylinder(this.scene, 4, 10);
        this.blade = new MyUnitCube(this.scene);
    }

    enableNormalViz() {
        this.rotor.enableNormalViz();
        this.bladeHolder.enableNormalViz();
        this.blade.enableNormalViz();
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -16.50);
        this.scene.scale(0.1,0.1,33);
        this.bladeHolder.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0.5, 0, -9.75);
        this.scene.scale(1,0.1,13);
        this.blade.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-0.5, 0, 9.75);
        this.scene.scale(1,0.1,13);
        this.blade.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-16.50, 0, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(0.1, 0.1, 33);
        this.bladeHolder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(9.75, 0, 0.5);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(1, 0.1, 13);
        this.blade.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-9.75, 0, -0.5);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(1, 0.1, 13);
        this.blade.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.scale(0.25,0.25,0.25);
        this.rotor.display();
        this.scene.popMatrix();
    }

    update () {
        this.rotor.update();
    }
}