const ventasdeldia =[ 120000, 95000, 150000, 80000 , 200000];
 let totalventas = 0;

 for( let i = 0; i<ventasdeldia.length; i++){
    
    totalventas += ventasdeldia[i];
    
 }

 console.log("El promedio de ventas a la semana es: ", totalventas/ventasdeldia.length)