import { proizvodi } from "./ProizvodiPodaci";

// 1/4 Read od CRUD
async function get(){
    return {data: proizvodi}
}

// 2/4 Create od CRUD
async function dodaj(proizvod){
    if(proizvodi.length === 0){
        proizvod.sifra = 1
    } else {
        proizvod.sifra = proizvodi[proizvodi.length - 1].sifra + 1
    }
    proizvodi.push(proizvod)
}

export default{
    get,
    dodaj
}
