function shortest(names){
    let short = names[0];
    for(const name of names){
        if(name.length < short.length){
            short = name;
        }
    }
    return short;
}

const nameString = ['abul','acc','kalam','ab'];
const shortestName = shortest(nameString);
console.log(shortestName);