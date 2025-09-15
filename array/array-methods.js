const getUsers = require("./db/users.js").getUsers;

const users = getUsers();

/* 2. Filtrar los usuarios que son mayores de 30 años. */

const olderThan30 = users.filter((user) => user.age > 30)

console.log(olderThan30); /** utilizo un filtro para las edades para que sean mayores de 30 anios*/

/* 24. Obtener un array con solo los valores de los objetos. */

const justValues = users.map(data => Object.values(data))

console.log(justValues)
/** Utilizo el metodo values de Object para que me regrese un 
 * arreglo con solo los datos de cada objeto del arreglo 
 * original de users */