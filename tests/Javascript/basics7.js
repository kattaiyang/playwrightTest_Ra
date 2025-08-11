module.exports = class PageClass {
    name = 'guna';
    age = 34;
    company = 'accenture';

    constructor(firstName, secondName){
        this.firstName =  firstName;
        this.secondName = secondName;
    }

    fullname()  {
        let fullName = this.firstName + this.secondName
        console.log("The full name is ",fullName);
    }
}


/*let pageClass = new PageClass("revi", "shanmugam");


console.log(pageClass.age);
console.log(pageClass.name)
console.log(pageClass.company)*/