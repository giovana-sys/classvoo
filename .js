class Voo {
    #status; 

    constructor(codigo, destino) {
        this.codigo = codigo;
        this.destino = destino;
        this.#status = "Aguardando Leitura do Radar";
    }

    get status() { 
        return this.#status; 
    }

    // MÉTODO OOP: A classe gerencia o seu próprio estado
    avaliarCondicoesClimaticas(velocidadeDoVento) {
        if (velocidadeDoVento > 80) {
            this.#status = "CANCELADO - Risco de Ciclone";
        } else {
            this.#status = "Liberado para Decolagem";
        }
    }
}

const dadosDaApi = [
    { id_voo: "G3-111", cidade: "Curitiba", vento_kmh: 90 },
    { id_voo: "LA-222", cidade: "São Paulo", vento_kmh: 40 }
];

console.log("Processando dados do Radar com Objetos Ricos...");

// Mapeamento: Transformando JSON em Instâncias de Classe (Hidratação)
const listaDeVoos = dadosDaApi.map(dado => {
    // 1. Criamos a instância da classe
    const voo = new Voo(dado.id_voo, dado.cidade);
    
    // 2. Delegamos a responsabilidade da decisão ao próprio objeto
    voo.avaliarCondicoesClimaticas(dado.vento_kmh);
    
    return voo;
});

// Exibição dos resultados
listaDeVoos.forEach(voo => {
    console.log(`Voo ${voo.codigo} para ${voo.destino} | Status: ${voo.status}`);
});