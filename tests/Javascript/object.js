let person = {
    firstname : 'Gunasekaran',
    lastName : 'kattaiyan'
}

let family ={
    father: 'Man',
    mother: 'women',
    childerenFirst: 'girl',
    childerenSecond : 'boy'
}

let company = {
    Role1 : 'CEO',
    Role2 : 'VP',
    Role3 : 'AVP',
    Role4 : 'Delivery Managers'

}

person.gender ='male';

company.names = function () {
    const rolesAll = this.Role1 + this.Role2;
    //console.log('newly added function into company objects', rolesAll);
    return 'Newly added function into company object: ' + rolesAll;
}

// Call the function to see the output
console.log(company.names());

let companys = {
    role: 'CEO',
    permanent : true ,
    vendor : {
        contractorsName :'G4S Services',
        vendors : 'grabHub',
        Popvendors : 'Aasiff brothers'
    },

    overallCompany: function() 
    {
        const overallCompanyValues = this.role + " required lunch in a " + companys.vendor.Popvendors + " " +this.permanent +" should be delicious lunch";
        console.log(overallCompanyValues);
    } 
}

console.log(family.father);
console.log(person.firstname);
console.log(company.Role4);
console.log(company.Role1);
console.log(company.Role1.replace('CEO','ceo'));

// another way:

console.log("another way to access values" + person['firstname']);

person.gender ='male';

console.log(person.gender);
delete person.gender;

console.log('we have removed the gender from the person object',person.gender);
console.log('gender' in person);

for (key in company){
    console.log(key);
}
for (let key in company){
    console.log("Displaying the company object values", key , company[key]);
}

console.log(companys.vendor.Popvendors);
console.log(companys.role);
console.log(companys.vendor);
console.log(companys.permanent);

//companys.permanent = false;

console.log("company", company.names());

console.log(companys.overallCompany());

for( let keys in companys ){
    console.log(companys[keys])
}

for (let key in person){
    console.log(key ,person[key])
}