const mobiles =[
    {name : 'Samsung', price : 20000, color : "white"},
    {name : 'Iphone', price : 200000, color : "white"},
    {name : 'Nokia', price : 2000, color : "white"},
    {name : 'Oppo', price : 10000, color : "white"},
]
function cheapest(phones){
    let min = phones[0];
    for(const phone of phones){
        if( phone.price < min.price ){
            min = phone;
        }
    }
    return min;
}
const cheapPhone = cheapest(mobiles);
console.log(cheapPhone);