const numbers = [1,2,3,4,]
const numbers2 =[6,8]
const allNumber = numbers.concat(numbers2)
console.log(allNumber)


 const hasNumber = numbers.includes(5)
  console.log(hasNumber)


const players = ['jamir','amir', 'karim', 'jasim']
if(players.includes('jamir')){
   console.log('jamir playing') 
}

const numbs =[1,3,5]
const joined = numbs.join( '2')
console.log(joined)

const numbers1 =[1,2,3,4,5,]
const position = numbers1.indexOf(3)
console.log('position of 3', position)
console.log(Array.isArray(numbers1))