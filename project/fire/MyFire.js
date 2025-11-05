import { CGFobject, CGFappearance, CGFtexture, CGFshader } from "../../lib/CGF.js";
import { MyCone } from "../shapes/MyCone.js";
import { MyFireSmall } from "./MyFireSmall.js";

export class MyFire extends CGFobject {
    constructor(scene, x, y, z, numSmallFires, fireRadius, smallFireBase, smallFireHeight, scale, texture) {
        super(scene);

        this.position = [x, y, z];
        this.numSmallFires = numSmallFires;
        this.fireRadius = fireRadius;
        this.scale = scale;
        this.texture = texture;
        this.active = true;

        this.smallFires = [];
        for (let i = 0; i < this.numSmallFires; i++) {
            const base = smallFireBase * (0.8 + Math.random() * 0.4);
            const height = smallFireHeight * (0.8 + Math.random() * 0.6);
            this.smallFires.push(new MyFireSmall(scene, base, height, texture));
        }

        this.centralCone = new MyCone(scene, 20, 10);

        this.fireAppearance = new CGFappearance(scene);
        this.fireAppearance.setAmbient(1, 1, 1, 1.0);
        this.fireAppearance.setDiffuse(1, 1, 1, 1.0);
        this.fireAppearance.setSpecular(1, 1, 1, 1.0);
        this.fireAppearance.setShininess(1.0);
        this.fireAppearance.setTexture(texture);
        this.fireAppearance.setTextureWrap("REPEAT", "REPEAT");
    }

    display() {
        if (!this.active) return;
        
        const [x, y, z] = this.position;

        this.scene.pushMatrix();
        this.scene.translate(x, y, z);
        this.scene.scale(this.scale, this.scale, this.scale);

        // Central flame
        this.scene.pushMatrix();
        this.scene.scale(0.3, 1.0, 0.3);
        this.fireAppearance.apply();
        this.centralCone.display();
        this.scene.popMatrix();

        // Surrounding small flames
        for (let i = 0; i < this.numSmallFires; i++) {
            const angle = (2 * Math.PI / this.numSmallFires) * i;
            const dx = this.fireRadius * Math.cos(angle);
            const dz = this.fireRadius * Math.sin(angle);

            this.scene.pushMatrix();
            this.scene.translate(dx, 0, dz);
            this.scene.rotate(-angle, 0, 1, 0);
            this.smallFires[i].display();
            this.scene.popMatrix();
        }

        this.scene.popMatrix();
    }
}