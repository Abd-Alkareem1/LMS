import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="aboutPage">
        <section className="aboutOne">
          <Container className="my-5">
            <h1 className="colorText1 fw-bold text-center my-5">About Us</h1>
                <div className="fw-bold firstBox">
                    <Link to="/" className="colorText4">Home</Link>
                    <span className="colorText1"> / About Us</span>
                </div>
          </Container>
        </section>
        <section className="aboutTwo">
          <div className="containerHomeBox">
            <div className="homeBox">
              <h3 className="headingBox">Quality Education</h3>
              <p className="text-secondary">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
              <Button className="btnBox" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore Courses → </Button>
            </div>
            <div className="homeBox">
              <h3 className="headingBox">Experienced Teachers</h3>
              <p className="text-secondary">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
              <Button className="btnBox" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore Courses → </Button>
            </div>
            <div className="homeBox">
              <h3 className="headingBox">Delicious Food</h3>
              <p className="text-secondary">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
              <Button className="btnBox" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore Courses → </Button>
            </div>
          </div>
        </section>
        <section className="aboutThree">
          <Container className="my-5">
            <Row className="align-items-start">
              <Col md={6}>
                  <img 
                    src="./img/free-course-967x1024.png"
                    className="img-fluid rounded mt-5"
                    alt="About-Image"
                  />
                </Col>
                <Col md={6} className="my-5">
                  <br/><br/><br/>
                  <h1 className="colorText1 fw-bold">Learn New Skills To Go <span className="colorText2">Fhead For Your  </span>Career.</h1>
                  <br/>
                  <p className="text-secondary">Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et simply. From blogs to emails to ad copies, auto-generate</p>
                  <p className="text-secondary">catchy, original, and high-converting copies in popular tones languages.From blogs to emails to ad copies, auto-generate catchy, original and high-converting copies.</p>
                  <br/>
                  <p className="text-secondary fw-bold">Auto-generate catchy original and high-converting copies in popular tones languages. From blogs to emails to ad copies auto-generate catchy</p>
                  <br/>
                  <Button className="btnSkills" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore More</Button>
              </Col>
            </Row>
          </Container>
        </section>
        <section className="aboutFour">
          <Container className="my-5">
            <p className="colorText3 fw-bold">Why Choose Edusion __________________</p>
            <h1 className="colorText1 fw-bold">Find The <span className="colorText2">Best Features</span> Of Edusion</h1>
            <Row className="align-items-start my-5 g-4">
              <Col md={4}>
                <div className="aboutBox">
                  <div className="d-flex">
                    <div className="aboutIcon">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="40" 
                        fill="currentColor" 
                        className="bi bi-book m-3 text-secondary" 
                        viewBox="0 0 16 16">
                        <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="colorText1 fw-bold mx-3">Learn More</h4>
                      <h4 className="colorText1 fw-bold mx-3">Anywhere</h4>
                    </div>
                  </div>
                  <p className="text-secondary mt-4 mx-3">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="aboutBox">
                  <div className="d-flex">
                    <div className="aboutIcon">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="40"  
                        fill="currentColor" 
                        className="bi bi-suit-heart m-3 text-secondary" 
                        viewBox="0 0 16 16">
                        <path d="m8 6.236-.894-1.789c-.222-.443-.607-1.08-1.152-1.595C5.418 2.345 4.776 2 4 2 2.324 2 1 3.326 1 4.92c0 1.211.554 2.066 1.868 3.37.337.334.721.695 1.146 1.093C5.122 10.423 6.5 11.717 8 13.447c1.5-1.73 2.878-3.024 3.986-4.064.425-.398.81-.76 1.146-1.093C14.446 6.986 15 6.131 15 4.92 15 3.326 13.676 2 12 2c-.777 0-1.418.345-1.954.852-.545.515-.93 1.152-1.152 1.595zm.392 8.292a.513.513 0 0 1-.784 0c-1.601-1.902-3.05-3.262-4.243-4.381C1.3 8.208 0 6.989 0 4.92 0 2.755 1.79 1 4 1c1.6 0 2.719 1.05 3.404 2.008.26.365.458.716.596.992a7.6 7.6 0 0 1 .596-.992C9.281 2.049 10.4 1 12 1c2.21 0 4 1.755 4 3.92 0 2.069-1.3 3.288-3.365 5.227-1.193 1.12-2.642 2.48-4.243 4.38z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="colorText1 fw-bold mx-3">Expert</h4>
                      <h4 className="colorText1 fw-bold mx-3">Instructor</h4>
                    </div>
                  </div>
                  <p className="text-secondary mt-4 mx-3">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="aboutBox">
                  <div className="d-flex">
                    <div className="aboutIcon">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="40" 
                        fill="currentColor" 
                        className="bi bi-person m-3 text-secondary" 
                        viewBox="0 0 16 16">
                        <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="colorText1 fw-bold mx-3">Team</h4>
                      <h4 className="colorText1 fw-bold mx-3">Management</h4>
                    </div>
                  </div>
                  <p className="text-secondary mt-4 mx-3">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="aboutBox">
                  <div className="d-flex">
                    <div className="aboutIcon">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="40"  
                        fill="currentColor" 
                        className="bi bi-eye m-3 text-secondary" 
                        viewBox="0 0 16 16">
                        <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/>
                        <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="colorText1 fw-bold mx-3">Course</h4>
                      <h4 className="colorText1 fw-bold mx-3">Planing</h4>
                    </div>
                  </div>
                  <p className="text-secondary mt-4 mx-3">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="aboutBox">
                  <div className="d-flex">
                    <div className="aboutIcon2">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="40" 
                        fill="currentColor" 
                        className="bi bi-lightbulb m-3 text-secondary" 
                        viewBox="0 0 16 16">
                        <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1"/>
                    </svg>
                    </div>
                    <div>
                      <h4 className="colorText1 fw-bold mx-3 mt-3">Teacher Monitoring</h4>
                    </div>
                  </div>
                  <p className="text-secondary mt-4 mx-3">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="aboutBox">
                  <div className="d-flex">
                    <div className="aboutIcon">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="40"  
                        fill="currentColor" 
                        className="bi bi-envelope m-3 text-secondary" 
                        viewBox="0 0 16 16">
                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="colorText1 fw-bold mx-3 mt-3">24/7 Strong Support</h4>
                    </div>
                  </div>
                  <p className="text-secondary mt-4 mx-3">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.</p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <section className="aboutFive">
          <Container className="my-5">
            <p className="colorText3 fw-bold">Some Fun Fact _________________</p>
            <h1 className="colorText1 fw-bold">Our Great <span className="colorText2">Achievement</span></h1>
            <Row className="">
              <Col xs={12} md={6} lg={3}>
                <div>
                  <div className="boxAchievement d-flex">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="60" 
                      color="#4154f1"
                      fill="currentColor" 
                      className="bi bi-emoji-smile fw-bold  me-3" 
                      viewBox="0 0 16 16">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                      <path d="M4.285 9.567a.5.5 0 0 1 .683.183A3.5 3.5 0 0 0 8 11.5a3.5 3.5 0 0 0 3.032-1.75.5.5 0 1 1 .866.5A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1-3.898-2.25.5.5 0 0 1 .183-.683M7 6.5C7 7.328 6.552 8 6 8s-1-.672-1-1.5S5.448 5 6 5s1 .672 1 1.5m4 0c0 .828-.448 1.5-1 1.5s-1-.672-1-1.5S9.448 5 10 5s1 .672 1 1.5"/>
                    </svg>
                    <div>
                      <h1 className="colorText1 fw-bold">854</h1>
                      <p className="text-secondary">Enrolled Students</p>
                    </div>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={6} lg={3}>
                <div>
                  <div className="boxAchievement d-flex">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="60" 
                      color="#EE6C20"
                      fill="currentColor" 
                      className="bi bi-files me-3" 
                      viewBox="0 0 16 16">
                      <path d="M13 0H6a2 2 0 0 0-2 2 2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 2 2 0 0 0 2-2V2a2 2 0 0 0-2-2m0 13V4a2 2 0 0 0-2-2H5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1M3 4a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>
                    </svg>
                    <div>
                      <h1 className="colorText1 fw-bold">521</h1>
                      <p className="text-secondary">Academic Programs</p>
                    </div>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={6} lg={3}>
                <div>
                  <div className="boxAchievement d-flex">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="60"
                      color="#15BE56" 
                      fill="currentColor" 
                      className="bi bi-headset me-3" 
                      viewBox="0 0 16 16">
                      <path d="M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.366a1 1 0 0 1-.866.5h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 .866.5H11.5A1.5 1.5 0 0 0 13 12h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6a5 5 0 0 0-5-5"/>
                    </svg>
                    <div>
                      <h1 className="colorText1 fw-bold">136</h1>
                      <p className="text-secondary">Winning Award</p>
                    </div>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={6} lg={3}>
                <div>
                  <div className="boxAchievement d-flex">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="70" 
                      color="#BB0852"
                      fill="currentColor" 
                      className="bi bi-person me-3" 
                      viewBox="0 0 16 16">
                      <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                    </svg>
                    <div>
                      <h1 className="colorText1 fw-bold">93</h1>
                      <p className="text-secondary">Certified Students</p>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <section className="aboutSix">
          <Container className="my-5">
            <p className="colorText3 fw-bold">TEAM MEMBER _______________________</p>
            <h1 className="colorText1 fw-bold">Our Expert <span className="colorText2"> Instructors</span></h1>
            <Row className="align-items-start my-5 g-4">
              <Col md={3}>
                <div className="teamBox text-center">
                  <div className="teamSocial">
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-facebook" 
                        viewBox="0 0 16 16">
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-twitter" 
                        viewBox="0 0 16 16">
                        <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-linkedin" 
                        viewBox="0 0 16 16">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                      </svg>
                    </p>
                  </div>
                  <img
                    src="./img/team2.jpg"
                    className="img-fluid w-100"
                    alt="Team-Image"
                  />
                  <h4 className="colorText3 fw-bold mt-3">Daniel Miller</h4>
                  <p className="colorText3 fw-bold">--------●--------</p>
                  <p className="text-secondary mt-0">Logo Expert</p>
                  <p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">3 Courses</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-person-fill" 
                      viewBox="0 0 16 16">
                      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">3 Students</span>
                  </p>
                </div>
              </Col>
              <Col md={3}>
                <div className="teamBox text-center">
                  <div className="teamSocial">
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-facebook" 
                        viewBox="0 0 16 16">
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-twitter" 
                        viewBox="0 0 16 16">
                        <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-linkedin" 
                        viewBox="0 0 16 16">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                      </svg>
                    </p>
                  </div>
                  <img
                    src="./img/team1.jpg"
                    className="img-fluid w-100"
                    alt="Team-Image"
                  />
                  <h4 className="colorText3 fw-bold mt-3">Masum Billah</h4>
                  <p className="colorText3 fw-bold">--------●--------</p>
                  <p className="text-secondary mt-0">Developer</p>
                  <p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">6 Courses</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-person-fill" 
                      viewBox="0 0 16 16">
                      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">5 Students</span>
                  </p>
                </div>
              </Col>
              <Col md={3}>
                <div className="teamBox text-center">
                  <div className="teamSocial">
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-facebook" 
                        viewBox="0 0 16 16">
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-twitter" 
                        viewBox="0 0 16 16">
                        <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-globe-americas" 
                        viewBox="0 0 16 16">
                        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0M2.04 4.326c.325 1.329 2.532 2.54 3.717 3.19.48.263.793.434.743.484q-.121.12-.242.234c-.416.396-.787.749-.758 1.266.035.634.618.824 1.214 1.017.577.188 1.168.38 1.286.983.082.417-.075.988-.22 1.52-.215.782-.406 1.48.22 1.48 1.5-.5 3.798-3.186 4-5 .138-1.243-2-2-3.5-2.5-.478-.16-.755.081-.99.284-.172.15-.322.279-.51.216-.445-.148-2.5-2-1.5-2.5.78-.39.952-.171 1.227.182.078.099.163.208.273.318.609.304.662-.132.723-.633.039-.322.081-.671.277-.867.434-.434 1.265-.791 2.028-1.12.712-.306 1.365-.587 1.579-.88A7 7 0 1 1 2.04 4.327Z"/>
                      </svg>
                    </p>
                  </div>
                  <img
                    src="./img/team3.jpg"
                    className="img-fluid w-100"
                    alt="Team-Image"
                  />
                  <h4 className="colorText3 fw-bold mt-3">Kenneth Renteria</h4>
                  <p className="colorText3 fw-bold">--------●--------</p>
                  <p className="text-secondary mt-0">Marketer</p>
                  <p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">0 Courses</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-person-fill" 
                      viewBox="0 0 16 16">
                      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">0 Students</span>
                  </p>
                </div>
              </Col>
              <Col md={3}>
                <div className="teamBox text-center">
                  <div className="teamSocial">
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-facebook" 
                        viewBox="0 0 16 16">
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-twitter" 
                        viewBox="0 0 16 16">
                        <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
                      </svg>
                    </p>
                    <p>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-linkedin" 
                        viewBox="0 0 16 16">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
                      </svg>
                    </p>
                  </div>
                  <img
                    src="./img/team4.jpg"
                    className="img-fluid w-100"
                    alt="Team-Image"
                  />
                  <h4 className="colorText3 fw-bold mt-3">Richard Hood</h4>
                  <p className="colorText3 fw-bold">--------●--------</p>
                  <p className="text-secondary mt-0">UI UX Designer</p>
                  <p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">2 Courses</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-person-fill" 
                      viewBox="0 0 16 16">
                      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
                    </svg>
                    <span className="colorText1 text-decoration-underline mx-2 fw-bold ">0 Students</span>
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <section className="aboutSeven">
          <Container className="my-5">
            <p className="colorText3 fw-bold">Frequently Asked Question _______________________</p>
            <h1 className="colorText1 fw-bold">General <span className="colorText2"> Questions</span></h1>
            <Row className="align-items-start">
              <Col md={6}>
                <div className="dropdown mt-3">
                  <button className="bn dropdown-toggle dropdownQuestion" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    What does it take excellent author?
                  </button>
                  <ul class="dropdown-menu">
                    <ol><b className="dropdownAnswer">Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use.</b></ol>
                  </ul>
                </div>
                <div className="dropdown">
                  <button className="bn dropdown-toggle dropdownQuestion" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Who will view my content?
                  </button>
                  <ul class="dropdown-menu">
                    <ol><b className="dropdownAnswer">Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use.</b></ol>
                  </ul>
                </div>
                <div className="dropdown">
                  <button className="bn dropdown-toggle dropdownQuestion" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    What does it take become an author?
                  </button>
                  <ul class="dropdown-menu">
                    <ol><b className="dropdownAnswer">Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use.</b></ol>
                  </ul>
                </div>
                <div className="dropdown">
                  <button className="bn dropdown-toggle dropdownQuestion" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    How to Change my Password easily?
                  </button>
                  <ul class="dropdown-menu">
                    <ol><b className="dropdownAnswer">Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use.</b></ol>
                  </ul>
                </div>
                <div className="dropdown">
                  <button className="bn dropdown-toggle dropdownQuestion" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    How does it create content?
                  </button>
                  <ul class="dropdown-menu">
                    <ol><b className="dropdownAnswer">Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use.</b></ol>
                  </ul>
                </div>
              </Col>
              <Col md={6}>
                <img
                  src="./img/faq.png"
                  alt="Question&Answer-Image"
                  className="img-fluid rounded"
                />
              </Col>
            </Row>
          </Container>
        </section>
        <section className="aboutEight">
          <Container className="my-5">
            <div className="trustedCompany">
            <h4>Trusted Company Arround The World!</h4>
            </div>
            <div className="imgBox my-5">
              <img src="./img/1.png" alt="img1" />
              <img src="./img/2.png" alt="img2" />
              <img src="./img/3.png" alt="img3" />
              <img src="./img/4.png" alt="img4" />
              <img src="./img/5.png" alt="img5" />
            </div>
          </Container>
        </section>
      </div>
  );
}

export default About;