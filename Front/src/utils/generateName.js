const firstParts = ['os', 'ka', 'bel', 'mor']
const secondParts = ['iris', 'dor', 'fire', 'gorn']

export default function generateName(){
    const first = firstParts[Math.floor(Math.random() * firstParts.length)]
    
    
    const second = secondParts[Math.floor(Math.random() * secondParts.length)]
   
    
    
    return first[0].toUpperCase() + first.slice(1) + second
    
    
}