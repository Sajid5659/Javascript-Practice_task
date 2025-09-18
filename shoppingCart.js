const products = [
    {name:'shirt', price:500, quantity : 3},
    {name:'pant', price:400, quantity : 2},
    {name:'shoe', price:1000, quantity : 2},
    {name:'watch', price:1500, quantity : 1},
]

function totalCost(products){
    let total = 0;
    for(const product of products ){
        const totalValue = product.price * product.quantity;
        total += totalValue;
    }
    return total;
}
const variable = totalCost(products);
console.log('total price :', variable);