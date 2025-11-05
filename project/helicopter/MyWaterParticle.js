import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MyUnitCube } from "../shapes/MyUnitCube.js";

export class MyWaterParticle extends CGFobject {
    constructor(scene, position) {
        super(scene);
        this.scene = scene;
        this.position = [...position]; // [x, y, z]
        this.velocity = [0, -1.5, 0];
        this.cube = new MyUnitCube(scene);
    }

    update(delta_t = 1) {
        this.position[1] += this.velocity[1] * delta_t;
    }

    isDead() {
        return this.position[1] <= 0;
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(...this.position);
        this.scene.scale(0.5, 0.5, 0.5);
        this.scene.setAmbient(0.2, 0.4, 0.9, 1.0);
        this.scene.setDiffuse(0.2, 0.5, 1.0, 1.0);
        this.scene.setSpecular(0.5, 0.6, 0.9, 1.0);
        this.scene.setShininess(30.0);
        this.cube.display();
        this.scene.popMatrix();
    }
}
