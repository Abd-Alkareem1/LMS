import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Signup() {
    return (
        <div className="signupPage">
            <section className="signupOne">
                <Container className="my-5">
                    <h1 className="colorText1 fw-bold text-center my-5">Student Registration</h1>
                    <div className="fw-bold firstBoxs">
                       <Link to="/" className="colorText4">Home</Link>
                        <span className="colorText1"> / Student Registration</span>
                    </div>
                </Container>
            </section>
            <section className="signupTwo">
                <Container className="my-5">
                    <div className="signupAccess">
                        <img
                            src="./img/construction.png"
                            alt=""
                            className="img-fluid mb-5"
                        />
                        <h4 className="colorText1">Oooh! Access Denied</h4>
                        <span className="text-secondary">You do not have access to this area of the application. Please</span>
                        <p className="text-secondary">refer to your system administrator.</p>
                    </div>
                    <div className="signupAccess">
                        <Link to="/" className="colorText3 fw-bold mt-5 text-decoration-none" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Go To Home</Link>
                    </div>
                </Container>
            </section>
        </div>
    );
}

export default Signup;