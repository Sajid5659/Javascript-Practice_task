function add(num1,num2){
    const total = num1+num2;
    return total;
}

function substract (num1,num2){
        const total = num1-num2;
        return total;
}

function multiply (num1, num2){
    const total = num1 * num2;
    return total;
}

function divide( num1, num2){
    const total = num1 / num2;
    return total;
}

function result ( n1, n2, operation){
    if(operation === 'add'){
        return add(n1,n2);
    }
    else if(operation === 'substract'){
        return substract(n1,n2);
    }
    else if(operation === 'multiply'){
        return multiply(n1,n2);
    }
    else if(operation === 'divide'){
        return divide(n1,n2);
    }
}

const value = result(12,4,"divide");
console.log(value);