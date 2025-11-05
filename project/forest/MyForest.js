import { CGFobject, CGFtexture } from "../../lib/CGF.js";
import { MyTree } from "./MyTree.js";

export class MyForest extends CGFobject {
    constructor(scene, lines, columns) {
        super(scene);
        this.trees = [];
        this.lines = lines;
        this.columns = columns;

        this.scale = 1.7;
        this.translateX = -135;
        this.translateY = 0;
        this.translateZ = -50;

        const cellWidth = 100 / columns; // Adjusted spacing for columns
        const cellHeight = 100 / lines; // Adjusted spacing for lines
        const minDistance = 2; // Minimum distance between trees

        this.trunkTexture = new CGFtexture(scene, "textures/bark1.png");
        this.leavesTexture = new CGFtexture(scene, "textures/leaves.png");

        for (let i = 0; i < lines; i++) {
            this.trees[i] = [];
            for (let j = 0; j < columns; j++) {
                let position;
                let isOverlapping;

                do {
                    isOverlapping = false;

                    // Random position within the cell
                    const offsetX = Math.random() * cellWidth - cellWidth / 2;
                    const offsetZ = Math.random() * cellHeight - cellHeight / 2;
                    position = { x: j * cellWidth + offsetX, z: i * cellHeight + offsetZ };

                    // Check for overlap with existing trees
                    for (let row of this.trees) {
                        for (let existingTree of row) {
                            const dx = position.x - existingTree.position.x;
                            const dz = position.z - existingTree.position.z;
                            const distance = Math.sqrt(dx * dx + dz * dz);
                            if (distance < minDistance) {
                                isOverlapping = true;
                                break;
                            }
                        }
                        if (isOverlapping) break;
                    }
                } while (isOverlapping);

                const inclination = Math.random() * 10;
                const axis = Math.random() < 0.5; // Randomly choose between X and Z axis
                const radius = Math.random() * 2 + 1; // Random radius between 1 and 3
                const height = Math.random() * 5 + 5; // Random height between 3 and 5
                const color = Math.random() < 0.5
                    ? [
                        Math.random() * 0.5 + 0.5, // Red component (0.5 to 1.0)
                        Math.random() * 0.2 + 0.3, // Green component (0.3 to 0.5)
                        0                           // Blue component (0.0)
                    ] // Tone of red
                    : Math.random() < 0.5
                    ? [
                        Math.random() * 0.2 + 0.3, // Red component (0.3 to 0.5)
                        Math.random() * 0.5 + 0.5, // Green component (0.5 to 1.0)
                        Math.random() * 0.2        // Blue component (0.0 to 0.2)
                    ] // Tone of green
                    : [
                        Math.random() * 0.4 + 0.4, // Red component (0.4 to 0.8)
                        Math.random() * 0.4 + 0.4, // Green component (0.4 to 0.8)
                        Math.random() * 0.1        // Blue component (0.0 to 0.1)
                    ]; // Tone of natural yellow

                const tree = {
                    object: new MyTree(scene, inclination, axis, radius, height, color, this.leavesTexture, this.trunkTexture),
                    position: position
                };
                this.trees[i].push(tree);
            }
        }
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(this.translateX, this.translateY, this.translateZ);
        this.scene.scale(this.scale, this.scale, this.scale);
        for (let i = 0; i < this.lines; i++) {
            for (let j = 0; j < this.columns; j++) {
                const tree = this.trees[i][j];
                this.scene.pushMatrix();
                this.scene.translate(tree.position.x, 0, tree.position.z);
                tree.object.display();
                this.scene.popMatrix();
            }
        }
        this.scene.popMatrix();
    }

    getBoundingBox() {
        const totalWidth = 100;
        const totalDepth = 100; 

        const minX = this.translateX;
        const maxX = this.translateX + totalWidth * this.scale;

        const minZ = this.translateZ;
        const maxZ = this.translateZ + totalDepth * this.scale;

        return { minX, maxX, minZ, maxZ };
    }
    }