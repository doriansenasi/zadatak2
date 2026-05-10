import { useEffect, useState } from "react"
import ProizvodiService from "../../services/proizvodi/ProizvodiService"
import { Button, Table } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function ProizvodiPregled(){

    const navigate = useNavigate()
    const [proizvodi, setProizvodi] = useState([])

    useEffect(()=>{
        ucitajProizvode()
    },[])

    async function ucitajProizvode() {
        await ProizvodiService.get().then((odgovor)=>{
            setProizvodi(odgovor.data)
        })
    }

    return(
        <>
        <Link to={RouteNames.PROIZVODI_NOVI}
        className="btn btn-success w-100 my-3">
            Dodaj novi proizvod
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Naziv</th>
                    <th>Vrsta</th>
                    <th>Cijena (€)</th>
                    <th>Dostupan</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {proizvodi && proizvodi.map((proizvod)=>(
                    <tr key={proizvod.sifra}>
                        <td>{proizvod.naziv}</td>
                        <td>{proizvod.vrsta}</td>
                        <td>{proizvod.cijena.toFixed(2)}</td>
                        <td style={{textAlign: 'center'}}>
                            <GrValidate
                            size={25}
                            color={proizvod.dostupan ? 'green' : 'red'}
                            />
                        </td>
                        <td></td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
