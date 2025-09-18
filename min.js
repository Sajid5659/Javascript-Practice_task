function minValue(numbers){
  min = numbers[0];
  for(const num of numbers){
    if(num<min){
      min=num;
    }
  }
  return min;
}
const values = [20,20,0,40,50];
const ans=minValue(values);
console.log(ans);
