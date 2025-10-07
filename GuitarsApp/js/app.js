import{db} from './guitarras.js'
console.log(db[0].id)
console.log(db[10].imagen)
console.log(db[5].nombre)

console.log('Archivo Javascript cargando')
alert('Carga archivo')


//iterar arrays
//ciclos
// for(let i = 0;1 < db.length; i++){
//     console.log(db[i].nombre)
// }
// Metodos´de arrays 
db.forEach(
    function(guitar){
    console.log(guitar.nombre)
}
)