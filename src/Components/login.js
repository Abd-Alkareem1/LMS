import { Container, Form } from "react-bootstrap";

function Login() {
    return(
        <div className="loginPage">
            <section className="loginOne">
                <Container className="my-5">
                    <div className="loginBox">
                        <h4 className="my-4">Hi, Welcome back!</h4>
                        <div className="loginBox2">
                            <ul className="loginList">
                                <li className="fw-bold">Student Login:</li>
                                <li>Username: David</li>
                                <li>Password: Bg9pObj^79WR</li>
                                <li className="fw-bold">Instructor Login:</li>
                                <li>Username: Kenneth</li>
                                <li>Password: Agbj^79Wgdkd</li>
                            </ul>
                        </div>
                        <Form className="mt-4">
                            <Form.Group className="mb-3" controlId="formName">
                                <Form.Control type="text" placeholder="Username or Email Address" required />
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="formName">
                                <Form.Control type="password" placeholder="Password" required />
                            </Form.Group>
                            <div className="d-flex"> 
                                <Form.Check 
                                    type="checkbox"
                                    label=" Keep me signed in"
                                    className="me-auto"
                                />
                                <p href="#!" className="text-secondary">Forgot Password?</p>
                            </div>
                            <div className="text-center">
                                <button type="submit" className="fw-bold formBLogin">Sign In</button>
                            </div>
                        </Form>
                    </div>
                </Container>
            </section>
        </div>
    );
}

export default Login;