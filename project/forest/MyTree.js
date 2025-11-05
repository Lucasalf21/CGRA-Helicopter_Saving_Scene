import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MyCone } from "../shapes/MyCone.js";
import { MyPyramid } from "../shapes/MyPyramid.js";

export class MyTree extends CGFobject {
    constructor(scene, inclination, axis, radius, height, color, leaves, trunk) {
        super(scene);
        this.inclination = inclination * Math.PI / 180; // Convert to radians
        this.axis = axis // true if rotating over X, false if rotating over Z;
        this.radius = radius;
        this.height = height;
        this.color = color;

        // Trunk
        this.trunk = new MyCone(scene, 64, 1);
        this.trunkMaterial = new CGFappearance(scene);
        this.trunkMaterial.setAmbient(0.5, 0.25, 0.1, 1.0);
        this.trunkMaterial.setDiffuse(0.5, 0.25, 0.1, 1.0);
        this.trunkMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.trunkMaterial.setShininess(10.0);
        this.trunkMaterial.setTexture(trunk);
        this.trunkMaterial.setTextureWrap("REPEAT", "REPEAT");

        // Leaves (treetop)
        this.leafMaterial = new CGFappearance(scene);
        this.leafMaterial.setAmbient(color[0], color[1], color[2], 1.0);
        this.leafMaterial.setDiffuse(color[0], color[1], color[2], 1.0);
        this.leafMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.leafMaterial.setShininess(10.0);
        this.leafMaterial.setTexture(leaves);
        
        this.treetop = [];
        this.numPyramids = 2/5 * this.height;
        this.treetopHeight = 0.8 * height;
        this.pyramidHeightDiff = this.treetopHeight / this.numPyramids;

        for (let i = 0; i < this.numPyramids; i++) {
            const pyramidHeight = 1.8 * this.treetopHeight / this.numPyramids;
            const pyramidRadius = 1.5 * this.radius * (1 - 0.5 * (i / this.numPyramids)); // Subtle decrease in radius
            this.treetop.push({ pyramid: new MyPyramid(scene, 8), height: pyramidHeight, radius: pyramidRadius });
        }
    }

    display() {
        this.scene.pushMatrix();

        // Rotate the tree based on the inclination value
        if (this.axis) {
            this.scene.rotate(this.inclination, 1, 0, 0); // Rotate around the X-axis
        } else {
            this.scene.rotate(this.inclination, 0, 0, 1); // Rotate around the Z-axis
        }

        // Display trunk
        this.scene.pushMatrix();
        this.trunkMaterial.apply();
        this.scene.scale(this.radius / 2, this.height, this.radius / 2);
        this.trunk.display();
        this.scene.popMatrix();

        // Display treetop
        let currentHeight = 0.2 * this.height;
        for (const pyramid of this.treetop) {
            this.scene.pushMatrix();
            this.leafMaterial.apply();
            this.scene.translate(0, currentHeight, 0); // Position pyramid
            this.scene.scale(pyramid.radius, pyramid.height, pyramid.radius); // Scale pyramid
            pyramid.pyramid.display();
            this.scene.popMatrix();

            currentHeight += this.pyramidHeightDiff; // Move up for the next pyramid
        }

        this.scene.popMatrix();
    }
}