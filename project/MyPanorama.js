import { CGFobject } from "../lib/CGF.js";
import { CGFappearance } from "../lib/CGF.js";
import { MySphere } from "./shapes/MySphere.js";

export class MyPanorama extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.objectMaterial = new CGFappearance(scene);
        this.objectMaterial.setAmbient(10, 10, 10, 1.0);
        this.objectMaterial.setDiffuse(1, 1, 1, 1.0);
        this.objectMaterial.setSpecular(1, 1, 1, 1.0);
        this.objectMaterial.setShininess(1.0);
        
        this.objectMaterial.loadTexture(texture);
        this.objectMaterial.setTextureWrap("ROTATE", "ROTATE");
        
        scene.sphere = new MySphere(scene, 64, 64, true);
        this.initBuffers();
    }

    display() {
        this.scene.pushMatrix();
        this.objectMaterial.apply();
        this.scene.translate(this.scene.camera.position[0], this.scene.camera.position[1], this.scene.camera.position[2])
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.scale(400,400,400)
        this.scene.sphere.display();
        this.scene.popMatrix();
    }
}