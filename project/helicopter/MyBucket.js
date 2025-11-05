import { CGFappearance, CGFobject } from "../../lib/CGF.js";
import { MyTruncatedCone } from "../shapes/MyTruncatedCone.js";
import { MyCylinder } from "../shapes/MyCylinder.js";
import { MySphere } from "../shapes/MySphere.js";

export class MyBucket extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.filled = false;
        this.bucket = new MyTruncatedCone(scene, 32, 32, 0.5);

        this.waterTex = new CGFappearance(scene);
        this.scene.setAmbient(0.2, 0.4, 0.9, 1.0);
        this.scene.setDiffuse(0.2, 0.5, 1.0, 1.0);
        this.scene.setSpecular(0.5, 0.6, 0.9, 1.0);
        this.scene.setShininess(30.0);

        this.waterTex.loadTexture("textures/water.png");
        this.waterTex.setTextureWrap("REPEAT", "REPEAT");

        this.water = new MyCylinder(scene, 32, 32);

        this.holder1 = new MyCylinder(scene, 16, 4);
        this.holder2 = new MyCylinder(scene, 16, 4);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.scale(1,3,1);

        this.scene.pushMatrix();
        this.scene.translate(0, 1, 0);
        this.scene.rotate(Math.PI, 1, 0, 0);
        this.bucket.display();
        this.scene.popMatrix();

        
        this.scene.pushMatrix();
        this.scene.translate(1.15, 1.5, 0);
        this.scene.rotate(-Math.PI / 8, 0, 0, 1);
        this.scene.scale(0.05, 0.6, 0.05);
        this.holder1.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-1.15, 1.5, 0);
        this.scene.rotate(Math.PI / 8, 0, 0, 1);
        this.scene.scale(0.05, 0.6, 0.05);
        this.holder2.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, 0.85, 0);
        this.scene.scale(0.8, 0.01, 0.8);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.waterTex.apply();
        if (this.filled) this.water.display();
        this.scene.popMatrix();
        
        this.scene.popMatrix();
    }  
}