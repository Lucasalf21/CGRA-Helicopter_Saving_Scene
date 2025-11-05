import { CGFobject, CGFtexture, CGFshader } from "../../lib/CGF.js";
import { MyFire } from "./MyFire.js";

export class MyForestFire extends CGFobject {
    constructor(scene, forestBox, numFires = 10) {
        super(scene);
        this.forestBox = forestBox;
        this.numFires = numFires;
        this.fires = [];
        this.fireData = [];

        this.startTime = Date.now();

        this.texture = new CGFtexture(scene, "textures/fire.png");

        this.shader = new CGFshader(scene.gl, "shaders/fire.vert", "shaders/fire.frag");
        this.shader.setUniformsValues({ uTime: 0 });
        
        this.spawnFires();
    }
    
    spawnFires() {
        const { minX, maxX, minZ, maxZ } = this.forestBox;
        
        for (let i = 0; i < this.numFires; i++) {
            const x = Math.random() * (maxX - minX) + minX;
            const z = Math.random() * (maxZ - minZ) + minZ;
            const y = 0;
            
            const scale = 5 + Math.random() * 5;
            const fireTimingData = {
                timeOffset: Math.random() * 10.0,        // Random offset 0-10 seconds
                speedMultiplier: 0.7 + Math.random() * 0.6, // Speed between 0.7x - 1.3x
                fire: new MyFire(this.scene, x, y, z, 6, 0.2, 0.4, 0.4, scale, this.texture)
            };
            
            this.fires.push(fireTimingData.fire);
            this.fireData.push(fireTimingData);
        }
    }
    
    display() {
        const currentTime = Date.now();
        const baseTimeFactor = (currentTime - this.startTime) / 1000;

        this.scene.setActiveShader(this.shader);

        this.scene.pushMatrix();

        for (let i = 0; i < this.fires.length; i++) {
            const data = this.fireData[i];
            
            const uniqueTime = (baseTimeFactor + data.timeOffset) * data.speedMultiplier;
            
            this.shader.setUniformsValues({ uTime: uniqueTime });
            
            data.fire.display();
        }

        this.scene.popMatrix();
    }

    extinguishClosestFire(x, z, radius = 3) {
        let extinguished = false;
        
        for (const fire of this.fires) {
            if (!fire.active) continue;
            
            // Fire position is stored in fire.position array [x, y, z]
            const dx = fire.position[0] - x;
            const dz = fire.position[2] - z;
            const distance = Math.sqrt(dx * dx + dz * dz);
            
            if (distance <= radius) {
                fire.active = false;
                extinguished = true;
            }
        }
        
        return extinguished;
    }

    getFires() {
        return this.fires;
    }
}