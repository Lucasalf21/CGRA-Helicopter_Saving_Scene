import {CGFobject} from '../../lib/CGF.js'

export class MySphere extends CGFobject {
    constructor(scene, slices, stacks, inverted = false) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.inverted = inverted;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
        
        let latitude = - Math.PI / 2;
        let deltaLat = Math.PI / (2 * this.stacks);
        let longitude = 0;
        let deltaLong = 2 * Math.PI / this.slices;

        for (let i = 0; i <= 2 * this.stacks; i++) {
            longitude = 0;

            for (let j = 0; j <= this.slices; j++) {

                let x = Math.cos(latitude) * Math.cos(longitude);
                let y = Math.cos(latitude) * Math.sin(longitude);
                let z = Math.sin(latitude);


                this.vertices.push(x, y, z);
                this.normals.push(x, y, z);

                let u = j / this.slices;
                let v = i / (2 * this.stacks);
                
                this.texCoords.push(u, v);

                longitude += deltaLong;
            }
            latitude += deltaLat;
        }

        // South pole indices
        for (let i = 1; i <= this.slices + 1; i++) {
            if (this.inverted) this.indices.push(0, this.slices + i - 1, this.slices + i);
            else this.indices.push(0, this.slices + i, this.slices + i - 1);
        }

        // North pole indices

        let northPole = this.vertices.length / 3 - this.slices;
        for (let i = 1; i <= this.slices + 1; i++) {
            if (this.inverted) this.indices.push(northPole, northPole - i, northPole - i - 1);
            else this.indices.push(northPole, northPole - i - 1, northPole - i);
        }

        // Middle indices

        for (let i = 1; i < 2 * this.stacks - 1; i++) {
            for (let j = 0; j <= this.slices; j++) {
                let first = i * (this.slices + 1) + j;
                let second = first + this.slices + 1;

                if (this.inverted) {
                    this.indices.push(first, second, first + 1);
                    this.indices.push(second, second + 1, first + 1);
                } else {
                    this.indices.push(first, first + 1, second);
                    this.indices.push(second, first + 1, second + 1);
                }
            }
        }

        console.log(this.texCoords)

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

