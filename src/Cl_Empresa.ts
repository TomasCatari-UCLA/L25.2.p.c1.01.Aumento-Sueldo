import Cl_Trabajador from './Cl_Trabajador.js';

export default class Cl_Empresa {
  private acMontoExtra: number;
  private cntEmpObr: number; 
  private cntGeneral: number;

  constructor() {
    this.acMontoExtra = 0;
    this.cntEmpObr = 0;
    this.cntGeneral = 0;

  }

  procesarTrab(T: Cl_Trabajador): void {
   this.cntGeneral++;
   if (T.Tipo == 1){
    this.cntEmpObr++
   };
   this.acMontoExtra += T.montoExtra()
    }



  // B
   MontoExtraTotal(): number{
    return this.acMontoExtra
  }

 // C
  PorcTrab(): number {
    return ((this.cntEmpObr/this.cntGeneral)*100)
  }
 
}