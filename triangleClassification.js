function clasificarTriangulos(a, b, c){
    const MAX = 1000000;
    if (arguments.length !== 3){
        return "No válido";
    }
    if(!Number.isInteger(a) || !Number.isInteger(b) || !Number.isFinite(c)){
        return "No válido";
    }
    if(a <= 0 || b <= 0 || c<= 0){
        return "No válido";
    } 
    if(a > MAX || b > MAX || c > MAX){
        return "Fuera de rango";
    }
    if(a >= b + c || b >= a + c || c >= a + b) {
        return "No válido";
    }
    if(a === b && b === c){
        return "Equilatero";
    }
    if(a === b || b === c || a === c){
        return "Isóceles";
    }
    return "Escaleno";
}
module.exports = clasificarTriangulos;