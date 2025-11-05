import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MyPlane } from "./shapes/MyPlane.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyLake } from "./lake/MyLake.js";
import { MyForest } from "./forest/MyForest.js";
import { MyHeli } from "./helicopter/MyHeli.js";
import { MyBuilding } from "./building/MyBuilding.js";
import { MyForestFire } from "./fire/MyForestFire.js";

export class MyScene extends CGFscene {
  constructor() {
    super();
  }

  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    this.gl.clearColor(0, 0, 0, 1.0);
    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);

    this.grassTex = new CGFappearance(this);
    this.grassTex.setAmbient(0.2, 0.5, 0.2, 1.0);
    this.grassTex.setDiffuse(0.2, 0.5, 0.2, 1.0);
    this.grassTex.setSpecular(0.1, 0.3, 0.1, 1.0);
    this.grassTex.setShininess(10.0);
    this.grassTex.loadTexture("textures/grass2.jpg");
    this.grassTex.setTextureWrap("REPEAT", "REPEAT");

    this.panorama = new MyPanorama(this, "textures/panorama.png");

    this.building = new MyBuilding(this, 10, 3, 2, "textures/window.png", [1, 1, 1, 1]);
    this.heli = new MyHeli(this, this.building.getHelipadPosition());
    this.forest = new MyForest(this, 20, 10);
    this.lake = new MyLake(this);
    this.forestFire = new MyForestFire(this, this.forest.getBoundingBox(), 20);

    this.followHeli = false;
    this.speedFactor = 1.0;

    this.setUpdatePeriod(50);
  }

  initLights() {
    this.lights[0].setPosition(200, 200, 200, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }

  initCameras() {
    this.camera = new CGFcamera(
      1,
      0.1,
      1000,
      vec3.fromValues(50, 100, 200),
      vec3.fromValues(0, 0, 0)
    );
  }

  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    if (this.heli.filling) {
      if (this.heli.position[1] == this.heli.minAltitude) {
        if (this.gui.isKeyPressed("KeyP")) {
          text += " P ";
          keysPressed = true;
          this.heli.setTargetAltitude(this.heli.maxAltitude);
          this.heli.filling = false;
          this.heli.bucket.filled = true;
          this.building.helipad.setManeuver("UP");
        }
      }
    } else {
      if (this.gui.isKeyPressed("KeyW")) {
        text += " W ";
        keysPressed = true;
        this.heli.accelerate(0.02);
      }
      if (this.gui.isKeyPressed("KeyS")) {
        text += " S ";
        keysPressed = true;
        this.heli.accelerate(-0.02);
      }
      if (this.gui.isKeyPressed("KeyA")) {
        text += " A ";
        keysPressed = true;
        this.heli.turn(0.25);
      }
      if (this.gui.isKeyPressed("KeyD")) {
        text += " D ";
        keysPressed = true;
        this.heli.turn(-0.25);
      }
      if (this.gui.isKeyPressed("KeyP")) {
        text += " P ";
        keysPressed = true;
        this.heli.setTargetAltitude(this.heli.maxAltitude);
        this.building.helipad.setManeuver("UP");
      }
      if (this.gui.isKeyPressed("KeyR")) {
        text += " R ";
        keysPressed = true;
        this.heli.flyToHelipad();
      }
      if (this.gui.isKeyPressed("KeyL")) {
        text += " L ";
        keysPressed = true;
        if (this.heli.aboveLake()) this.heli.fillBucket();
        else this.heli.flyToHelipad();
      }
      if (this.gui.isKeyPressed("KeyO")){
        text += " O ";
        keysPressed = true;
        this.heli.dropWater();
      }
    }

    if (keysPressed)
      console.log(text);
  }

  update(t) {
    this.checkKeys();
    this.heli.update();
    
    if (this.followHeli) {
      const heliPos = [
        this.heli.position[0],
        this.heli.position[1],
        this.heli.position[2]
      ];
      const camHeight = 60;
      const camBack = 40;

      const camX = heliPos[0] - camBack * Math.sin(this.heli.angle);
      const camY = heliPos[1] + camHeight;
      const camZ = heliPos[2] - camBack * Math.cos(this.heli.angle);

      this.camera.setPosition(vec3.fromValues(camX, camY, camZ));
      this.camera.setTarget(vec3.fromValues(heliPos[0], heliPos[1] + 2, heliPos[2]));
    }

    if (this.heli.targetAltitude != null || this.heli.resetting)
      this.building.helipad.blendFactor = Math.sin(t / 250) * 0.5 + 0.5;
    else
      this.building.helipad.blendFactor = 0;
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }

  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    this.panorama.display();

    this.pushMatrix();
    this.grassTex.apply();
    this.scale(1000, 0.1, 1000);
    this.rotate(-Math.PI / 2, 1, 0, 0);
    this.plane.display();
    this.popMatrix();

    this.building.display();

    this.heli.display();

    this.forest.display();
    
    this.lake.display();
    
    this.forestFire.display();
    
    this.setActiveShader(this.defaultShader);
  }
}