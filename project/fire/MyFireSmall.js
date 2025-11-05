import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyPyramid } from "../shapes/MyPyramid.js";

export class MyFireSmall extends CGFobject {
    constructor(scene, base, height, texture) {
        super(scene);
        this.base = base;
        this.height = height;

        this.pyramid = new MyPyramid(scene, 4, 1);

        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient(1, 1, 1, 1.0);
        this.appearance.setDiffuse(1, 1, 1, 1.0);
        this.appearance.setSpecular(1, 1, 1, 1.0);
        this.appearance.setShininess(1.0);
        this.appearance.setTexture(texture);
        this.appearance.setTextureWrap("REPEAT", "REPEAT");
    } 

    display() {
        this.appearance.apply();
        this.scene.pushMatrix();
        this.scene.scale(this.base, this.height, this.base);
        this.pyramid.display();
        this.scene.popMatrix();
    }
}