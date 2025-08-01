import Cl_Empresa from "./Cl_Empresa.js";
import Cl_Trabajador from "./Cl_Trabajador.js";

const Trabajador1: Cl_Trabajador = new Cl_Trabajador("555",200,2);
const Trabajador2: Cl_Trabajador = new Cl_Trabajador("888",500,1);
const Trabajador3: Cl_Trabajador = new Cl_Trabajador("777",400,2);
const Trabajador4: Cl_Trabajador = new Cl_Trabajador("666",600,1);
const Trabajador5: Cl_Trabajador = new Cl_Trabajador("444",800,1);
const Empresa: Cl_Empresa = new Cl_Empresa();

Empresa.procesarTrab(Trabajador1);
Empresa.procesarTrab(Trabajador2);
Empresa.procesarTrab(Trabajador3);
Empresa.procesarTrab(Trabajador4);
Empresa.procesarTrab(Trabajador5);


alert(`La cedula:${Trabajador1.Cedula} tiene nuevo sueldo de ${Trabajador1.SueldoNuevo()}$ <br>
       La cedula:${Trabajador2.Cedula} tiene nuevo sueldo de ${Trabajador2.SueldoNuevo()}$ <br>
       La cedula:${Trabajador3.Cedula} tiene nuevo sueldo de ${Trabajador3.SueldoNuevo()}$ <br>
       La cedula:${Trabajador4.Cedula} tiene nuevo sueldo de ${Trabajador4.SueldoNuevo()}$ <br>
       La cedula:${Trabajador5.Cedula} tiene nuevo sueldo de ${Trabajador5.SueldoNuevo()}$ <br>
       
       Total a pagar solo por aumento del sueldo: ${Empresa.MontoExtraTotal()}$ <br>
       Porcentaje de personal obrero: ${Empresa.PorcTrab()}%
       `);

console.log(`
       La cedula:${Trabajador1.Cedula} tiene nuevo sueldo de ${Trabajador1.SueldoNuevo()}$ <br>
       La cedula:${Trabajador2.Cedula} tiene nuevo sueldo de ${Trabajador2.SueldoNuevo()}$ <br>
       La cedula:${Trabajador3.Cedula} tiene nuevo sueldo de ${Trabajador3.SueldoNuevo()}$ <br>
       La cedula:${Trabajador4.Cedula} tiene nuevo sueldo de ${Trabajador4.SueldoNuevo()}$ <br>
       La cedula:${Trabajador5.Cedula} tiene nuevo sueldo de ${Trabajador5.SueldoNuevo()}$ <br>
       
       Total a pagar solo por aumento del sueldo: ${Empresa.MontoExtraTotal()}$ <br>
       Porcentaje de personal obrero: ${Empresa.PorcTrab()}%
       `);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
  salida.innerHTML = `
       La cedula:${Trabajador1.Cedula} tiene nuevo sueldo de ${Trabajador1.SueldoNuevo()}$ <br>
       La cedula:${Trabajador2.Cedula} tiene nuevo sueldo de ${Trabajador2.SueldoNuevo()}$ <br>
       La cedula:${Trabajador3.Cedula} tiene nuevo sueldo de ${Trabajador3.SueldoNuevo()}$ <br>
       La cedula:${Trabajador4.Cedula} tiene nuevo sueldo de ${Trabajador4.SueldoNuevo()}$ <br>
       La cedula:${Trabajador5.Cedula} tiene nuevo sueldo de ${Trabajador5.SueldoNuevo()}$ <br>
       
       Total a pagar solo por aumento del sueldo: ${Empresa.MontoExtraTotal()}$ <br>
       Porcentaje de personal obrero: ${Empresa.PorcTrab()}%
       `;
} else console.error("No se pudo encontrar el elemento con el id 'salida'.")