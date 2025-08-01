export default class Cl_Empresa {
    constructor() {
        this.acMontoExtra = 0;
        this.cntEmpObr = 0;
        this.cntGeneral = 0;
    }
    procesarTrab(T) {
        this.cntGeneral++;
        if (T.Tipo == 1) {
            this.cntEmpObr++;
        }
        ;
        this.acMontoExtra += T.montoExtra();
    }
    // B
    MontoExtraTotal() {
        return this.acMontoExtra;
    }
    // C
    PorcTrab() {
        return ((this.cntEmpObr / this.cntGeneral) * 100);
    }
}
