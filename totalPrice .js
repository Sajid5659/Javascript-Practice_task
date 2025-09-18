function totalCost(shirtQ ,pantQ, shoeQ){
  const perShirt =500;
  const perPant = 600;
  const perShoe = 1200;

  const totalShirt = shirtQ * perShirt;
  const totalpant = pantQ * perPant;
  const totalShoe = shoeQ * perShoe;

  const totalCost = totalShirt + totalpant + totalShoe;
  return totalCost;
}

const total = totalCost(2,3,1);
console.log(total);