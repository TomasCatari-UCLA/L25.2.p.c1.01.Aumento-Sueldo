export default class Cl_Trabajador {
    constructor(c, s, t) {
        this._Sueldobase = 0;
        this._Tipo = 0;
        this._Cedula = c;
        this.Sueldobase = s;
        this.Tipo = t;
    }
    set Cedula(Cedula) {
        this._Cedula = Cedula;
    }
    get Cedula() {
        return this._Cedula;
    }
    set Sueldobase(Sueldobase) {
        this._Sueldobase = +Sueldobase;
    }
    get Sueldobase() {
        return this._Sueldobase;
    }
    set Tipo(Tipo) {
        this._Tipo = +Tipo;
    }
    get Tipo() {
        return this._Tipo;
    }
    montoExtra() {
        if (this.Tipo === 1) {
            return (this.Sueldobase) * 0.20;
        }
        else if (this.Tipo === 2) {
            return (this.Sueldobase) * 0.10;
        }
        else
            return 0;
    }
    SueldoNuevo() {
        return (this.Sueldobase + this.montoExtra());
    }
}
