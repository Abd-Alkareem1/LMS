import { Col, Container, Form, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

function Contact() {
    return (
        <div className="contactPage">
            <section className="contactOne">
                <Container className="my-5">
                    <h1 className="colorText1 fw-bold text-center my-5">Contact</h1>
                    <div className="fw-bold firstBox">                
                        <Link to="/" className="colorText4">Home</Link>
                        <span className="colorText1"> / Contact</span>
                    </div>
                </Container>
            </section>
            <section className="contactTwo">
                <div className="containerBox">
                    <div className="contactBox">
                        <p>
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                width="50" 
                                color="#2eca7f"
                                fill="currentColor" 
                                className="bi bi-map" 
                                viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M15.817.113A.5.5 0 0 1 16 .5v14a.5.5 0 0 1-.402.49l-5 1a.5.5 0 0 1-.196 0L5.5 15.01l-4.902.98A.5.5 0 0 1 0 15.5v-14a.5.5 0 0 1 .402-.49l5-1a.5.5 0 0 1 .196 0L10.5.99l4.902-.98a.5.5 0 0 1 .415.103M10 1.91l-4-.8v12.98l4 .8zm1 12.98 4-.8V1.11l-4 .8zm-6-.8V1.11l-4 .8v12.98z"/>
                            </svg>
                        </p>
                        <h4 className="fw-bold colorText1 mb-4">Our Location</h4>
                        <span className="text-secondary">3481 Melrose Place, Beverly Hills</span>
                        <p className="text-secondary">CA 90210</p>
                    </div>
                    <div className="contactBox">
                        <p>
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                width="50" 
                                color="#2eca7f"
                                fill="currentColor" 
                                className="bi bi-phone" 
                                viewBox="0 0 16 16">
                                <path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"/>
                                <path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2"/>
                            </svg>
                        </p>
                        <h4 className="fw-bold colorText1 mb-4">Telephone</h4>
                        <span className="text-secondary">(+1) 517 397 7100</span>
                        <p className="text-secondary">(+1) 411 315 8138</p>
                    </div>
                    <div className="contactBox">
                        <p>
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                width="50" 
                                color="#2eca7f"
                                fill="currentColor" 
                                className="bi bi-envelope" 
                                viewBox="0 0 16 16">
                            <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>
                            </svg>
                        </p>
                        <h4 className="fw-bold colorText1 mb-4">Send Email</h4>
                        <span className="text-secondary">Info@example.com</span>
                        <p className="text-secondary">admin@example.com</p>
                    </div>
                </div>
            </section>
            <section className="contactThree">
                <Container className="my-5">
                    <h1 className="colorText1 fw-bold text-center my-5">Send your message.</h1>
                    <Form>
                        <Row className="mb-3">
                            <Col sm={12} md={6}>
                                <Form.Group controlId="formName">
                                    <Form.Label className="fw-bold colorText1">Name</Form.Label>
                                    <Form.Control type="text"  required />
                                </Form.Group>
                            </Col>
                            <Col sm={12} md={6}>
                                <Form.Group controlId="formEmail">
                                    <Form.Label className="fw-bold colorText1">Email</Form.Label>
                                    <Form.Control type="email"  required />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group controlId="formSubject">
                            <Form.Label className="fw-bold colorText1">Subject</Form.Label>
                            <Form.Control type="text"  required />
                        </Form.Group>
                        <Form.Group className="mb-5" controlId="formMessage">
                            <Form.Label className="fw-bold colorText1">Message</Form.Label>
                            <Form.Control as="textarea" rows={5} required />
                        </Form.Group>
                        <div className="text-center">
                            <button type="submit" className="px-4 py-2 fw-bold btnForm">Send Message</button>
                        </div>
                    </Form>
                </Container>
            </section>
        </div>
    );
}

export default Contact; 