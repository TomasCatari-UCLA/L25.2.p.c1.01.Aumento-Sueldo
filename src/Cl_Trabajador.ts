export default class Cl_Trabajador {
  private _Cedula: string;  
  private _Sueldobase: number = 0;
  private _Tipo: number = 0;
  constructor(c:string, s:number, t:number) {
    this._Cedula = c;
    this.Sueldobase = s;
    this.Tipo = t;
  }

 set Cedula(Cedula: string) {
    this._Cedula = Cedula;
  }

  get Cedula(): string {
    return this._Cedula;
  }
  set Sueldobase(Sueldobase: number) {
    this._Sueldobase = +Sueldobase;
  }

  get Sueldobase(): number {
    return this._Sueldobase;
  }

   set Tipo(Tipo: number) {
    this._Tipo = +Tipo;
  }

  get Tipo(): number {
    return this._Tipo;
  }

montoExtra(): number {
  if(this.Tipo === 1){
    return (this.Sueldobase) * 0.20
  }
  else if(this.Tipo === 2){
    return (this.Sueldobase) * 0.10
  } 
  else return 0
}

SueldoNuevo(): number{
  return (this.Sueldobase + this.montoExtra())
}

}
