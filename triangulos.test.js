const triangulos = require('./triangleClassification');
// Casos de prueba base
/*
Equilatero, Escaleno, Isoceles
Que no acepta 0
Que no acepta decimales
Que no aceptes valores negativos
Que un lado sea menor que la suma de los otros 2
Que si la suma es mayor es invalido
Que si la suma es menor que sea invalido
*/
// Caso de Prueba lado con longitud 0
test('Lado igual a 0', () => {
    // Arrange
    const a = 3;
    const b = 0;
    const c = 3;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo equilatero
test('Triangulo Equilatero', () => {
    // Arrange
    const a = 6;
    const b = 6;
    const c = 6;
    const expected = "Equilatero";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo Isoceles Permutacion 1
test('Triangulo Isóceles P1', () => {
    // Arrange
    const a = 3;
    const b = 3;
    const c = 2;
    const expected = "Isóceles";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo Isoceles Permutacion 2
test('Triangulo Isóceles P2', () => {
    // Arrange
    const a = 3;
    const b = 2;
    const c = 3;
    const expected = "Isóceles";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo Isoceles Permutacion 3
test('Triangulo Isóceles P3', () => {
    // Arrange
    const a = 2;
    const b = 3;
    const c = 3;
    const expected = "Isóceles";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo Escaleno
test('Triangulo Escaleno 1', () => {
    // Arrange
    const a = 3;
    const b = 4;
    const c = 5;
    const expected = "Escaleno";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

test('Triangulo Escaleno 2', () => {
    // Arrange
    const a = 2;
    const b = 3;
    const c = 4;
    const expected = "Escaleno";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba Longitud de lados Invalida

test('Longitud de lados Invalida', () => {
    // Arrange
    const a = 1;
    const b = 2;
    const c = 3;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba Lados Negativos
test('Lados Negativos', () => {
    // Arrange
    const a = 3;
    const b = -3;
    const c = 3;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});


// Caso de prueba Decimales
test('Decimales', () => {
    // Arrange
    const a = 3.5;
    const b = 4;
    const c = 5;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});


// Caso de prueba Numero incorrecto de parametros 
test('Numero incorrecto de parametros 1', () => {
    // Arrange
    const a = 3;
    const b = 4;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba Numero incorrecto de parametros 
test('Numero incorrecto de parametros 2', () => {
    // Arrange
    const a = 4;
    const b = 4;
    const c = 4;
    const d = 4;

    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c, d);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba  Trainagulo Isoceles casi Equilatero
test('Triangulo Isoceles casi equilatero', () => {
    // Arrange
    const a = 5;
    const b = 5;
    const c = 4;
    const expected = "Isóceles";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de Prueba Triangulo Escaleno casi Isoceles
test('Triangulo Escaleno casi Isoceles', () => {
    // Arrange
    const a = 10;
    const b = 11;
    const c = 13;
    const expected = "Escaleno";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});
// Caso de Prueba Triangulo Escaleno casi Equilatero
test('Triangulo Escaleno casi Equilatero', () => {
    // Arrange
    const a = 10;
    const b = 11;
    const c = 12;
    const expected = "Escaleno";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});


// Caso de prueba trangulo pequeño
test('Triangulo pequeño', () => {
    // Arrange
    const a = 1;
    const b = 1;
    const c = 1;
    const expected = "Equilatero";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo muy grande
test('Triangulo Equilatero con longitudes grandes', () => {
    // Arrange
    const a = 1000000;
    const b = 1000000;
    const c = 1000000;
    const expected = "Equilatero";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Caso de prueba triangulo muy grande
test('Triangulo Isoceles con longitudes grandes', () => {
    // Arrange
    const a = 1000000;
    const b = 1000000;
    const c = 999999;
    const expected = "Isóceles";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Casos de prueba de combinaciones de lados muy pequeños con muy grandes
test('Triangulo con lado a muy grande', () => {
    // Arrange
    const a = 1000000;
    const b = 1;
    const c = 1;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

test('Triangulo con lado b muy grande', () => {
    // Arrange
    const a = 1;
    const b = 1000000;
    const c = 1;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

test('Triangulo escaleno con 2 lados muy grandes', () => {
    // Arrange
    const a = 1000000;
    const b = 999999;
    const c = 2;
    const expected = "Escaleno";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});
// Caso de prueba de un lado mas grande que el max range
test('Triangulo Equilatero con longitudes fuera de rango', () => {
    // Arrange
    const a = 1000001;
    const b = 1000001;
    const c = 1000001;
    const expected = "Fuera de rango";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

// Casos de prueba donde uno de los lados es la suma de los otros 2
test('P2 lado igual a suma', () => {
    // Arrange
    const a = 1;
    const b = 3;
    const c = 2;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

test('P3 lado igual a suma', () => {
    // Arrange
    const a = 3;
    const b = 1;
    const c = 2;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});
// Casos de prueba donde uno de los lados es mayor que la suma de los otros 2

test('P1 lado mayor a suma', () => {
    // Arrange
    const a = 2;
    const b = 3;
    const c = 6;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

test('P2 lado mayor a suma', () => {
    // Arrange
    const a = 3;
    const b = 2;
    const c = 6;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});

test('P3 lado mayor a suma', () => {
    // Arrange
    const a = 3;
    const b = 6;
    const c = 2;
    const expected = "No válido";

    // Act
    const result = triangulos(a, b, c);

    // Assert
    expect(result).toBe(expected);
    
});