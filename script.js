class Shape{
    //numberOfObjects=0;
    calcPrem(){
    };
    calcArea(){
    };
    toString(){        
    };
};



class Rectangle extends Shape{
    #length;
    #width;
    static numberOfObjects = 0;
    constructor(l,w){
        if(Rectangle.numberOfObjects >= 1){
            throw("Only one rectangle can be made");
        }
        if(arguments.length != 2){
            throw("Invalid number of dimensions")
        }
        super();
        if(typeof l !== "number" || typeof w !=="number"){
            throw("Dimensions must be number")
        }
        this.#length = l;
        this.#width = w;
        Rectangle.numberOfObjects++;
    }
    calcPrem(){
        return 2*(this.#length + this.#width);
    }
    calcArea(){
        return this.#length * this.#width;
    };
    toString(){
        return (`The rectangle dimensions is ${this.#length},${this.#width} its perimeter is ${this.calcPrem()} its area is ${this.calcArea()}`)
    };
    static getnumberOfObjects(){
       return Rectangle.numberOfObjects;
    }
    
}
let rect = new Rectangle(4,5);
console.log(rect.toString());
console.log(`There are ${Rectangle.getnumberOfObjects()} rectangles`);
/*let rect1 = new Rectangle(5,6);
console.log(rect1.toString());
let rect2 = new Rectangle(8,7);
console.log(rect2.toString());
console.log(`There are ${Rectangle.getnumberOfObjects()} rectangles`);*/


class Square extends Shape{
    #side;
    static numberOfObjects = 0;
    constructor(s){
        if(Square.numberOfObjects >= 1){
            throw("Only one square can be made");
        }
        if(arguments.length != 1){
            throw("Invalid number of dimensions")
        }
        super();
        if(typeof s !== "number"){
            throw("Dimensions must be number")
        }
        this.#side = s;
        Square.numberOfObjects++;
    }
    calcPrem(){
        return 4*this.#side;
    }
    calcArea(){
        return this.#side * this.#side;
    }
    toString(){
        return (`The square dimension is ${this.#side} its perimeter is ${this.calcPrem()} its area is ${this.calcArea()}`);
    }
    static getnumberOfObjects(){
       return Square.numberOfObjects;
    }
}
let sq = new Square(5);
console.log(sq.toString());
console.log(`There are ${Square.getnumberOfObjects()} squares`);
/*let sq1 = new Square(7);
console.log(sq1.toString());
console.log(`There are ${Square.getnumberOfObjects()} squares`);*/


class Circle extends Shape{
    #radius;
    static numberOfObjects = 0;
    constructor(r){
        if(arguments.length != 1){
            throw("Invalid number of dimensions")
        }
        super();
        if(typeof r !== "number"){
            throw("Dimensions must be number")
        }
        this.#radius = r;
        Circle.numberOfObjects++;
    }
    calcPrem(){
        return 2*3.14*this.#radius;
    }
    calcArea(){
        return 3.14*this.#radius*this.#radius;
    }
    toString(){
        return (`The circle radius is ${this.#radius} its perimeter is ${this.calcPrem()} its area is ${this.calcArea()}`);
    }
     static getnumberOfObjects(){
       return Circle.numberOfObjects;
    }
}
let c = new Circle(3);
console.log(c.toString());
console.log(`There are ${Circle.getnumberOfObjects()} circles`);
let c1 = new Circle(5);
console.log(c1.toString());
let c2 = new Circle(2);
console.log(c2.toString());
let c3 = new Circle(4);
console.log(c3.toString());
console.log(`There are ${Circle.getnumberOfObjects()} circles`);

