import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import ProizvodiService from "../../services/proizvodi/ProizvodiService"

export default function ProizvodiNovi(){

    const navigate = useNavigate()

    async function dodaj(proizvod){
        await ProizvodiService.dodaj(proizvod).then(()=>{
            navigate(RouteNames.PROIZVODI)
        })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const podaci = new FormData(e.target)
        dodaj({
            naziv: podaci.get('naziv'),
            vrsta: podaci.get('vrsta'),
            cijena: parseFloat(podaci.get('cijena')),
            dostupan: podaci.get('dostupan') === 'on'
        })
    }

    return (
        <>
            <h3>Unos novog proizvoda</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv</Form.Label>
                    <Form.Control type="text" name="naziv" required />
                </Form.Group>

                <Form.Group controlId="vrsta">
                    <Form.Label>Vrsta</Form.Label>
                    <Form.Control type="text" name="vrsta" />
                </Form.Group>

                <Form.Group controlId="cijena">
                    <Form.Label>Cijena (€)</Form.Label>
                    <Form.Control type="number" name="cijena" min="0" step="0.01" />
                </Form.Group>

                <Form.Group controlId="dostupan">
                    <Form.Check label="Dostupan" name="dostupan" />
                </Form.Group>

                <Row className="mt-4">
                    <Col>
                        <Link to={RouteNames.PROIZVODI} className="btn btn-danger">
                            Odustani
                        </Link>
                    </Col>
                    <Col>
                        <Button type="submit" variant="success">
                            Dodaj proizvod
                        </Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
