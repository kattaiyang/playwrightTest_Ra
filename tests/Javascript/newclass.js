const { constrainedMemory } = require('process');
const PageClass = require('./basics7');

//let pageClass = new PageClass("hari", "Haran");
//pageClass.fullname();

class pet extends PageClass{
    
    constructor(firstName, lastName){
        super(firstName, lastName)
    }
    get location(){
        return 'BlueCross'
    }
}
const Pet = new pet("sam", "sung");
Pet.fullname();
