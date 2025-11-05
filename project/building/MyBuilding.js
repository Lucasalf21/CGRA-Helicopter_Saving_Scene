import { CGFobject, CGFtexture, CGFappearance } from '../../lib/CGF.js'
import { MyUnitCube } from '../shapes/MyUnitCube.js'
import { MyWindow } from './MyWindow.js'
import { MyDoor } from './MyDoor.js';
import { MyHelipad } from './MyHelipad.js';
import { MySign } from './MySign.js';

export class MyBuilding extends CGFobject {
    constructor(scene, totalWidth, numFloorsSideModules, numWindowsPerFloor, windowType, buildingColor) {
        super(scene);
        this.totalWidth = totalWidth;
        this.numFloorsSideModules = numFloorsSideModules;
        // Central module has one more floor than side modules
        this.numFloorsCentralModule = numFloorsSideModules + 1;
        this.numWindowsPerFloor = numWindowsPerFloor;
        this.windowType = windowType;
        this.buildingColor = buildingColor;

        this.centralModuleWidth = totalWidth * 0.6;
        this.sideModuleWidth = totalWidth * 0.5;
        this.sideModuleDepth = this.centralModuleWidth * 0.75;
        this.floorHeight = 2;

        this.scale = 6;
        this.translateX = 20;
        this.translateY = 0;
        this.translateZ = -150;

        this.helipadX = 0 * this.scale;
        this.helipadY = (this.floorHeight * (numFloorsSideModules + 1)) * this.scale;
        this.helipadZ = (-this.sideModuleDepth / 2) * this.scale;

        this.cube = new MyUnitCube(scene);
        this.window = new MyWindow(scene, new CGFtexture(scene, this.windowType));
        this.door = new MyDoor(scene, new CGFtexture(scene, 'textures/door.png'));
        this.sign = new MySign(scene, new CGFtexture(scene, 'textures/bombeiros.png'));
        this.helipad = new MyHelipad(scene,    new CGFtexture(scene, 'textures/helipad.png'), 
                                                new CGFtexture(scene, 'textures/helipadUP.png'), 
                                                new CGFtexture(scene, 'textures/helipadDOWN.png'));
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(this.translateX, this.translateY, this.translateZ);
        this.scene.scale(this.scale, this.scale, this.scale);

        this.drawMainModule();
        this.drawSideModules();
        this.drawFirstFloorElements();
        this.drawHelipad();
        this.drawWindowsMainModule();
        this.drawWindowsSideModules();

        this.scene.popMatrix();
    }

    drawMainModule() {
        this.scene.pushMatrix();

        const centralModuleHeight = this.floorHeight * this.numFloorsCentralModule;
        const yTranslate = centralModuleHeight / 2;

        this.scene.translate(0, yTranslate, -this.sideModuleDepth / 2);
        this.scene.scale(this.centralModuleWidth, centralModuleHeight, this.centralModuleWidth);
        this.scene.setDiffuse(...this.buildingColor);
        this.cube.display();

        this.scene.popMatrix();
    }

    drawSideModules() {
        const sideHeight = this.floorHeight * this.numFloorsSideModules;
        const yTranslate = sideHeight / 2;

        // Right side
        this.scene.pushMatrix();
        this.scene.translate(this.centralModuleWidth / 2 + this.sideModuleWidth / 2, yTranslate, -this.sideModuleDepth / 2);
        this.scene.scale(this.sideModuleWidth, sideHeight, this.sideModuleDepth);
        this.scene.setDiffuse(...this.buildingColor);
        this.cube.display();
        this.scene.popMatrix();

        // Left side
        this.scene.pushMatrix();
        this.scene.translate(-this.centralModuleWidth / 2 - this.sideModuleWidth / 2, yTranslate, -this.sideModuleDepth / 2);
        this.scene.scale(this.sideModuleWidth, sideHeight, this.sideModuleDepth);
        this.scene.setDiffuse(...this.buildingColor);
        this.cube.display();
        this.scene.popMatrix();
    }


    drawFirstFloorElements() {
        const doorHeight = this.floorHeight * 0.5;
        const doorWidth = this.sideModuleWidth * 0.15;

        const doorZ = (this.centralModuleWidth / 2 - this.sideModuleDepth / 2) * 1.1;

        this.scene.pushMatrix();
        this.scene.translate(0, 0, doorZ);
        this.scene.scale(doorWidth / 2, doorHeight / 2, 1);
        this.door.display();
        this.scene.popMatrix();

        const signHeight = this.floorHeight * 0.4;
        const signWidth = this.sideModuleWidth * 0.2;

        const signY = this.floorHeight / 1.5;
        const signZ = (this.centralModuleWidth / 2 - this.sideModuleDepth / 2) * 1.1;

        this.scene.pushMatrix();
        this.scene.translate(0, signY * 0.8, signZ);
        this.scene.scale((signWidth * 3) / 2, (signHeight * 3) / 2, 1);
        this.sign.display();
        this.scene.popMatrix();
    }

    drawHelipad() {
        const helipadSize = this.centralModuleWidth * 0.5;
        const helipadY = this.floorHeight * this.numFloorsCentralModule + 0.01;

        this.scene.pushMatrix();
        this.scene.translate(0, helipadY, -this.sideModuleDepth / 2);
        this.scene.scale(helipadSize, 1, helipadSize);
        this.helipad.display();
        this.scene.popMatrix();
    }

    drawWindowsMainModule() {
        const windowHeight = this.floorHeight * 0.5;
        const windowWidth = this.centralModuleWidth * 0.15;

        const windowZ = (this.centralModuleWidth / 2 - this.sideModuleDepth / 2) * 1.1;
        const spacingX = this.centralModuleWidth / (this.numWindowsPerFloor + 1);

        for (let floor = 1; floor < this.numFloorsCentralModule; floor++) {
            const windowY = floor * this.floorHeight + windowHeight / 2;

            for (let i = 0; i < this.numWindowsPerFloor; i++) {
                const windowX = -this.centralModuleWidth / 2 + spacingX * (i + 1);

                this.scene.pushMatrix();
                this.scene.translate(windowX, windowY, windowZ);
                this.scene.scale(windowWidth / 2, windowHeight / 2, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }
    }

    drawWindowsSideModules() {
        const windowHeight = this.floorHeight * 0.5;
        const windowWidth = this.centralModuleWidth * 0.15;
        const windowZ = (this.centralModuleWidth / 2 - this.sideModuleDepth / 2) / (this.sideModuleDepth * 2);

        const spacingX = this.sideModuleWidth / (this.numWindowsPerFloor + 1);

        // Right side
        for (let floor = 0; floor < this.numFloorsSideModules; floor++) {
            const windowY = floor * this.floorHeight + windowHeight / 2;
            for (let i = 0; i < this.numWindowsPerFloor; i++) {
                const windowX = this.centralModuleWidth / 2 + spacingX * (i + 1);

                this.scene.pushMatrix();
                this.scene.translate(windowX, windowY, windowZ);
                this.scene.scale(windowWidth / 2, windowHeight / 2, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }

        // Left side
        for (let floor = 0; floor < this.numFloorsSideModules; floor++) {
            const windowY = floor * this.floorHeight + windowHeight / 2;
            for (let i = 0; i < this.numWindowsPerFloor; i++) {
                const windowX = -this.centralModuleWidth / 2 - spacingX * (i + 1);

                this.scene.pushMatrix();
                this.scene.translate(windowX, windowY, windowZ);
                this.scene.scale(windowWidth / 2, windowHeight / 2, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }
    }

    enableNormalViz() {
        this.cube.enableNormalViz();
        this.window.enableNormalViz();
        this.door.enableNormalViz();
        this.sign.enableNormalViz();
        this.helipad.enableNormalViz(); 
    }

    getHelipadPosition() {
        return [this.helipadX + this.translateX, this.helipadY + this.translateY, this.helipadZ + this.translateZ];
    }
}