import { CGFappearance, CGFobject, CGFshader } from '../../lib/CGF.js';
import { MySphere } from '../shapes/MySphere.js';

export class MyHelipad extends CGFobject {
    constructor(scene, textureH, textureUp, textureDown) {
        super(scene);

        this.scene = scene;
        this.textureH = textureH;
        this.textureUp = textureUp;
        this.textureDown = textureDown;
        this.currentSecondaryTexture = textureUp;
        this.blendFactor = 0.0;

        this.appearance = new CGFappearance(scene);
        this.appearance.setAmbient(1, 1, 1, 1.0);
        this.appearance.setDiffuse(1, 1, 1, 1.0);
        this.appearance.setSpecular(1, 1, 1, 1.0);
        this.appearance.setShininess(1.0);

        this.shader = new CGFshader(scene.gl, "shaders/helipad.vert", "shaders/helipad.frag");

        this.startTime = Date.now();
        this.isManeuvering = false;
        this.maneuverStartTime = 0;

        this.markers = [];
        for (let i = 0; i < 4; i++) {
            this.markers.push({
                x: (i % 2 === 0 ? -1 : 1),
                z: (i < 2 ? -1 : 1),
                obj: new MySphere(scene, 10, 10)
            });
        }

        this.markerMaterial = new CGFappearance(scene);
        this.markerMaterial.setDiffuse(0.1, 0.1, 0.1, 1.0);
        this.markerMaterial.setSpecular(0.3, 0.3, 0.3, 1.0);
        this.markerMaterial.setShininess(10.0);

        this.initBuffers();
    }

    setManeuver(type) {
        this.currentSecondaryTexture = (type === "UP") ? this.textureUp : this.textureDown;
        this.isManeuvering = true;
        this.maneuverStartTime = Date.now();
    }

    endManeuver() {
        this.isManeuvering = false;
        this.markerMaterial.setEmission(0.0, 0.0, 0.0, 1.0);
    }

    updateMaterials() {
        if (!this.isManeuvering) return;

        let time = (Date.now() - this.maneuverStartTime) / 1000.0;
        let emissive = 0.5 + 0.5 * Math.sin(2 * Math.PI * time);

        this.markerMaterial.setEmission(emissive, emissive, emissive, 1.0);
    }

    initBuffers() {
        this.vertices = [
            -1, 0, -1,
             1, 0, -1,
             1, 0,  1,
            -1, 0,  1
        ];
        this.indices = [0, 2, 1, 0, 3, 2];
        this.normals = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0];
        this.texCoords = [1, 1, 0, 1, 0, 0, 1, 0];
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        this.updateMaterials();

        this.appearance.apply();
        this.textureH.bind(0);
        this.currentSecondaryTexture.bind(1);
        this.scene.setActiveShader(this.shader);
        this.shader.setUniformsValues({
            uSampler1: 0,
            uSampler2: 1,
            blendFactor: this.blendFactor
        });

        super.display();

        this.scene.setActiveShader(this.scene.defaultShader);

        // Render corner markers
        this.scene.pushMatrix();
        for (const marker of this.markers) {
            this.scene.pushMatrix();
            this.scene.translate(marker.x * 0.95, 0.05, marker.z * 0.95);
            this.scene.scale(0.1, 0.1, 0.1);
            this.markerMaterial.apply();
            marker.obj.display();
            this.scene.popMatrix();
        }
        this.scene.popMatrix();
    }
}
