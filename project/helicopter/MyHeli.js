import { CGFobject } from "../../lib/CGF.js";
import { MySphere } from "../shapes/MySphere.js";
import { CGFappearance } from "../../lib/CGF.js";
import { MyCone } from "../shapes/MyCone.js";
import { MyDonut } from "../shapes/MyDonut.js";
import { MyCylinder } from "../shapes/MyCylinder.js";
import { MyUnitCube } from "../shapes/MyUnitCube.js";
import { MyBigRotor } from "./MyBigRotor.js";
import { MySmallRotor } from "./MySmallRotor.js";
import { MyBucket } from "./MyBucket.js";
import { MyWaterParticle } from "./MyWaterParticle.js";

export class MyHeli extends CGFobject {
    constructor(scene, helipadCoords) {
        super(scene);
        this.helipadCoords = helipadCoords;

        this.position = [
            helipadCoords[0],
            helipadCoords[1] - 1.6,
            helipadCoords[2]
        ];
        this.angle = 0;
        this.velocity = [0, 0, 0];
        this.acceleration = [0, 0, 0];
        this.targetAltitude = null;
        this.tilt = 0; 
        this.maxAltitude = this.position[1] + 50;
        this.minAltitude = this.position[1] - helipadCoords[1];
        this.targetPosition = null;
        this.resetting = false;
        this.filling = false;
        this.resetPhase = 0; // 0 = idle, 1 = rotating, 2 = forward, 3 = reorient, 4 = descend

        this.waterParticles = [];

        this.scene = scene;
        this.rotorAngle = 0;
        this.initBuffers();

        this.body = new MySphere(this.scene, 32, 32);
        this.tail = new MySphere(this.scene, 16, 8);
        this.mast = new MyCone(this.scene, 16, 8);
        this.tailDonut = new MyDonut(this.scene, 32, 32);
        this.rotor = new MyBigRotor(this.scene);
        this.smallRotor = new MySmallRotor(this.scene);
        this.bucket = new MyBucket(this.scene);

        this.bladeHolder = new MyCylinder(this.scene, 4, 10);
        this.blade = new MyUnitCube(this.scene);
        this.landingGear = new MyCylinder(this.scene, 8, 4);

        this.metalTex = new CGFappearance(scene);
        this.metalTex.setAmbient(0.5, 0.5, 0.5, 1.0);
        this.metalTex.setDiffuse(0.5, 0.5, 0.5, 1.0);
        this.metalTex.setSpecular(1, 1, 1, 1.0);
        this.metalTex.setShininess(10.0);
        this.metalTex.loadTexture("textures/metal.png");
        this.metalTex.setTextureWrap("REPEAT", "REPEAT");

        this.engineeringTex = new CGFappearance(scene);
        this.engineeringTex.setAmbient(0.55, 0.176, 0.01, 1.0);
        this.engineeringTex.setDiffuse(0.55, 0.176, 0.01, 1.0);
        this.engineeringTex.setSpecular(1, 1, 1, 1.0);
        this.engineeringTex.setShininess(10.0);
    }

    enableNormalViz() {
        this.body.enableNormalViz();
        this.tail.enableNormalViz();
        this.mast.enableNormalViz();
        this.rotor.enableNormalViz();
        this.tailDonut.enableNormalViz();
        this.bladeHolder.enableNormalViz();
        this.blade.enableNormalViz();
        this.landingGear.enableNormalViz();
    }

    display(){
        this.scene.pushMatrix();
        this.buildHeli();
        for (const p of this.waterParticles) {
            p.display();
        }
        this.scene.popMatrix();
    }

    buildHeli() {
        this.scene.pushMatrix();
        this.scene.translate(...this.position);
        this.scene.rotate(this.angle, 0, 1, 0);
        this.scene.rotate(this.tilt, 1, 0, 0);

        this.engineeringTex.apply();

        this.scene.pushMatrix();
        this.scene.translate(0, 10, 0);
        this.scene.scale(5, 5, 8);
        this.body.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 12, -5);
        this.scene.scale(1.2, 1.2, 10);
        this.tail.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 12, -16);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(1.5, 1.5, 1.5);
        this.tailDonut.display();
        this.scene.popMatrix();

        this.metalTex.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 14, 0);
        this.scene.scale(0.8, 2.5, 0.8);
        this.mast.display();
        this.scene.popMatrix();

        const gearPos = [
            [4, 2, -6], [-4, 2, -6],
            [2.5, 6, -2], [2.5, 6, 2],
            [-2.5, 6, -2], [-2.5, 6, 2]
        ];
        for (let [x, y, z] of gearPos) {
            this.scene.pushMatrix();
            this.scene.translate(x, y, z);
            if (y > 2) {
                this.scene.rotate(Math.PI / 2, 1, 0, 0);
                this.scene.rotate((x > 0 ? 1 : -1) * Math.PI / 8, 0, 1, 0);
                this.scene.scale(0.15, 0.15, 4.1);
            } else {
                this.scene.scale(0.3, 0.3, 12);
            }
            this.landingGear.display();
            this.scene.popMatrix();
        }

        this.scene.pushMatrix();
        this.scene.translate(0, 12, -16);
        this.scene.rotate(this.rotorAngle, 1, 0, 0);
        this.smallRotor.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 16.25, 0);
        this.scene.rotate(this.rotorAngle, 0, 1, 0);
        this.rotor.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, -4, 0);
        this.scene.scale(2, 2, 2);
        if ((this.position[1] == this.maxAltitude) || !this.isOnHelipad()) this.bucket.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
    }

    setTargetAltitude(y) {
        this.targetAltitude = y;
    }

    update(delta_t = 1) {
        // Handle reset sequence (flying back to helipad)
        if (this.resetting) {
            this.handleResetSequence(delta_t);
        }

        // Handle normal altitude changes (when not resetting)
        if (!this.resetting && this.targetAltitude !== null) {
            const diff = this.targetAltitude - this.position[1];
            if (Math.abs(diff) > 0.1) {
                this.velocity[1] = Math.sign(diff) * 1.0;
            } else {
                this.position[1] = this.targetAltitude;
                this.velocity[1] = 0;
                this.targetAltitude = null;
                this.scene.building.helipad.endManeuver();
            }
        }

        // Rotor animation - only spin when not landed on helipad
        if (!this.isOnHelipad() || this.resetting) {
            this.rotorAngle += 0.5;
        }

        const friction = 0.98;
        this.velocity[0] *= friction;
        this.velocity[2] *= friction;
        this.velocity[1] *= 0.98;

        this.position[0] += this.velocity[0] * delta_t;
        this.position[1] += this.velocity[1] * delta_t;
        this.position[2] += this.velocity[2] * delta_t;

        if (!this.resetting && this.isOnHelipad()) {
            this.position = [
                this.helipadCoords[0],
                this.helipadCoords[1] - 1.6,
                this.helipadCoords[2]
            ];
            this.velocity = [0, 0, 0];
            this.angle = 0;
        }

        // Update tilt (for forward/backward movement effect)
        this.tilt *= 0.92;
        if (Math.abs(this.tilt) < 0.01) this.tilt = 0;

        // Handle water particles and fire extinguishing
        this.waterParticles.forEach(p => {
            p.update(delta_t);
            if (p.position[1] < 2 && p.position[1] > 0) {
                this.scene.forestFire.extinguishClosestFire(p.position[0], p.position[2], 6);
            }
        });
        this.waterParticles = this.waterParticles.filter(p => p.position[1] > 0 && !p.isDead());
    }

    handleResetSequence(delta_t) {
        const [hx, hy, hz] = [
            this.helipadCoords[0],
            this.helipadCoords[1] - 1.6,
            this.helipadCoords[2]
        ];

        const dx = hx - this.position[0];
        const dz = hz - this.position[2];
        const distanceXZ = Math.sqrt(dx * dx + dz * dz);

        switch (this.resetPhase) {
            case 1: // Rotate to face helipad
                const targetAngle = Math.atan2(dx, dz);
                let angleDiff = targetAngle - this.angle;
                
                // Normalize angle difference to [-π, π]
                while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
                while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;
                
                const rotationSpeed = 0.05 * this.scene.speedFactor;
                if (Math.abs(angleDiff) > rotationSpeed) {
                    this.angle += Math.sign(angleDiff) * rotationSpeed;
                } else {
                    this.angle = targetAngle;
                    this.resetPhase = 2;
                }
                break;

            case 2: // Move forward toward helipad
                if (distanceXZ > 1.0) {
                    const speed = 0.8 * this.scene.speedFactor;
                    const directionX = dx / distanceXZ;
                    const directionZ = dz / distanceXZ;
                    this.velocity[0] = directionX * speed;
                    this.velocity[2] = directionZ * speed;
                } else {
                    this.velocity[0] = 0;
                    this.velocity[2] = 0;
                    this.resetPhase = 3;
                }
                break;

            case 3: // Rotate to face forward (angle = 0)
                const forwardRotationSpeed = 0.05 * this.scene.speedFactor;
                let angleToZero = -this.angle;
                
                // Normalize to shortest rotation
                while (angleToZero > Math.PI) angleToZero -= 2 * Math.PI;
                while (angleToZero < -Math.PI) angleToZero += 2 * Math.PI;
                
                if (Math.abs(angleToZero) > forwardRotationSpeed) {
                    this.angle += Math.sign(angleToZero) * forwardRotationSpeed;
                } else {
                    this.angle = 0;
                    this.resetPhase = 4;
                }
                break;

            case 4: // Descend to helipad
                const dy = this.position[1] - hy;
                if (dy > 0.5) {
                    this.velocity[1] = -0.8 * this.scene.speedFactor;
                } else {
                    // Landing complete
                    this.position[0] = hx;
                    this.position[1] = hy;
                    this.position[2] = hz;
                    this.velocity = [0, 0, 0];
                    this.angle = 0;
                    this.tilt = 0;
                    this.resetting = false;
                    this.resetPhase = 0;
                    this.scene.building.helipad.endManeuver();
                }
                break;
        }
    }

    turn(v) {
        if (this.resetting || this.isOnHelipad()) return;

        this.angle += v * this.scene.speedFactor;
        let speed = Math.hypot(this.velocity[0], this.velocity[2]);
        const dir = this.angle;
        const forwardness = this.velocity[0] * Math.sin(dir - v) + this.velocity[2] * Math.cos(dir - v);
        if (forwardness < 0) speed = -speed;
        this.velocity[0] = speed * Math.sin(dir);
        this.velocity[2] = speed * Math.cos(dir);
    }

    accelerate(v) {
        if (this.resetting || this.isOnHelipad()) return;

        const dir = this.angle;
        let speed = Math.hypot(this.velocity[0], this.velocity[2]);
        if (this.velocity[0] * Math.sin(dir) + this.velocity[2] * Math.cos(dir) < 0) speed = -speed;
        speed += v * 2 * this.scene.speedFactor;

        this.velocity[0] = speed * Math.sin(dir);
        this.velocity[2] = speed * Math.cos(dir);

        const maxTilt = 0.35;
        if (v > 0) {
            this.tilt += 0.05 * this.scene.speedFactor;
            if (this.tilt > maxTilt) this.tilt = maxTilt;
        } else if (v < 0) {
            this.tilt -= 0.05 * this.scene.speedFactor;
            if (this.tilt < -maxTilt) this.tilt = -maxTilt;
        }
    }

    isOnHelipad() {
        const tolerance = 0.3;
        return (
            Math.abs(this.position[0] - this.helipadCoords[0]) < tolerance &&
            Math.abs(this.position[1] - (this.helipadCoords[1] - 1.6)) < tolerance &&
            Math.abs(this.position[2] - this.helipadCoords[2]) < tolerance
        );
    }

    flyToHelipad(){
        if (this.isOnHelipad()) return;
        
        this.resetting = true;
        this.resetPhase = 1;
        this.targetAltitude = null;
        this.filling = false;

        this.scene.building.helipad.setManeuver("DOWN");
    }

    aboveLake() {
        const x = this.position[0];
        const z = this.position[2];
        const cx = this.scene.lake.translateX;
        const cz = this.scene.lake.translateZ;
        const rx = this.scene.lake.scaleX;
        const rz = this.scene.lake.scaleZ;
        const dx = (x - cx) / rx;
        const dz = (z - cz) / rz;
        return (dx * dx + dz * dz) <= 1;
    }

    fillBucket() {
        this.velocity = [0, 0, 0];
        this.acceleration = [0, 0, 0];
        this.targetAltitude = this.minAltitude;
        this.filling = true;
        this.scene.building.helipad.setManeuver("DOWN");
    }

    dropWater() {
        if (!this.bucket.filled) return;

        const x = this.position[0];
        const z = this.position[2];
        const radius = 3;

        const fires = this.scene.forestFire.getFires();
        let fireUnderneath = false;
        for (const fire of fires) {
            if (!fire.active) continue;
            const dx = fire.position[0] - x;
            const dz = fire.position[2] - z;
            const distance = Math.sqrt(dx * dx + dz * dz);
            if (distance <= radius) {
                fireUnderneath = true;
                break;
            }
        }

        if (!fireUnderneath) {
            console.log("Cannot drop water: no active fire underneath.");
            return;
        }

        this.bucket.filled = false;

        const basePos = [
            this.position[0],
            this.position[1] - 5.5,
            this.position[2]
        ];

        for (let i = 0; i < 1000; i++) {
            const jitter = [
                Math.random() * 5,
                Math.random() * 3,
                Math.random() * 5
            ];
            const spawnPos = [
                basePos[0] + jitter[0],
                basePos[1] + jitter[1],
                basePos[2] + jitter[2]
            ];

            const particle = new MyWaterParticle(this.scene, spawnPos);
            this.waterParticles.push(particle);
        }
    }
}