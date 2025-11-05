import { CGFobject, CGFappearance, CGFtexture, CGFshader } from "../../lib/CGF.js";
import { MySphere } from "../shapes/MySphere.js";

/**
 * MyLake
 * @constructor
 * @param scene - Reference to MyScene
 */
export class MyLake extends CGFobject {
    constructor(scene) {
        super(scene);

        this.sphere = new MySphere(scene, 64, 32);

        this.translateX = 140;
        this.translateZ = 60;
        this.scaleX = 70;
        this.scaleZ = 50;

        // Create material for water
        this.material = new CGFappearance(scene);
        this.material.setAmbient(0.1, 0.2, 0.4, 1.0);
        this.material.setDiffuse(0.2, 0.4, 0.7, 1.0);
        this.material.setSpecular(0.8, 0.8, 0.9, 1.0);
        this.material.setShininess(100.0);
        
        // Main water texture
        this.waterTexture = new CGFtexture(scene, "textures/water.png");
        this.material.setTexture(this.waterTexture);
        this.material.setTextureWrap("REPEAT", "REPEAT");
        
        // Secondary texture for distortion/normal mapping
        this.waterDistortion = new CGFtexture(scene, "textures/water.png");
        
        // Create water shader
        try {
            this.waterShader = new CGFshader(scene.gl, "shaders/water.vert", "shaders/water.frag");
            
            // Set up shader uniforms
            this.waterShader.setUniformsValues({ 
                uSampler2: 1,  // Second texture unit for distortion/normal map
                timeFactor: 0  // Will be updated in display()
            });
            
            this.shaderLoaded = true;
            console.log("Water shader loaded successfully");
        } catch (error) {
            console.error("Failed to load water shader:", error);
            this.shaderLoaded = false;
        }
        
        // Time tracking for animation
        this.startTime = Date.now();
    }

    display() {
        this.material.apply();
        
        if (this.shaderLoaded) {
            // Calculate time factor for animation
            const currentTime = Date.now();
            const timeFactor = (currentTime - this.startTime) / 100;
            
            // Update shader time uniform
            this.waterShader.setUniformsValues({ timeFactor: timeFactor % 100 });
            
            // Set water shader as active
            this.scene.setActiveShader(this.waterShader);
            
            // Bind textures
            this.waterTexture.bind(0);      // Main water texture to unit 0
            this.waterDistortion.bind(1);   // Distortion texture to unit 1
        }
        
        // Transform and display the lake
        this.scene.pushMatrix();
        this.scene.translate(this.translateX, 0, this.translateZ);
        this.scene.scale(this.scaleX, 1, this.scaleZ);
        this.sphere.display();
        this.scene.popMatrix();
    }
}