import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="homePage">
      <section className="homeOne">
        <Container className="my-0">
          
          <Row className="justify-content-center text-center">
            <Col xs={12} md={8}>
              <h1 className="display-4 fw-bold colorText1">
                Get smart <span className="colorText2"> opportunity for</span> your
              </h1>
              <h1 className="display-4 fw-bold colorText1">best future</h1>
              <p className="text-secondary">It is a long established fact that reader will be distracted by readable content of a page when.</p>
              <br/>
              <div className="centerInput">
                <div className="inputWithButton">
                  <input className="inputSearch" type="search" placeholder="Search Your Course Here"></input>
                    <button type="submit" className="btnSearch">
                      Search
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        fill="currentColor" 
                        className="bi bi-send ms-2" 
                        viewBox="0 0 16 16">
                        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
                      </svg>
                    </button>
                </div>
              </div>
              <br/><br/>
              <p><span className="text-secondary">Popular Topic: </span>Business , Data Science , Digital Program , Finance</p>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="homeTwo">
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
      <section className="homeThree">
        <Container className="my-5">
        <p className="fw-bold colorText3">Start Learning ________________________</p>
        <h1 className="fw-bold colorText1">Popular <span className="colorText2">Topics To Learn</span> From Today.</h1>
        <div className="d-flex flex-wrap">
          <div className="startLearning d-flex">
            <img
              src='/img/ct5.svg'
              className="d-inline-block align-top me-4"
              alt="Business images"
            />
            <div>
              <h4 className="colorText1">Business</h4>
              <h5 className="colorText3">1 Courses</h5>
            </div>
            </div>
            <div className="startLearning d-flex">
              <img
                src='/img/ct6.svg'
                className="d-inline-block align-top me-4"
                alt="Data Science images"
              />
            <div>
              <h4 className="colorText1">Data Science</h4>
              <h5 className="colorText3">1 Courses</h5>
              </div>
            </div><div className="startLearning d-flex">
              <img
                src='/img/ct2.svg'
                className="d-inline-block align-top me-4"
                alt="Digital Program images"
              />
            <div>
              <h4 className="colorText1">Digital Program</h4>
              <h5 className="colorText3">2 Courses</h5>
            </div>
            </div>
            <div className="startLearning d-flex">
              <img
                src='/img/ct3.svg'
                className="d-inline-block align-top me-4"
                alt="Finance images"
              />
              <div>
                <h4 className="colorText1">Finance</h4>
                <h5 className="colorText3">2 Courses</h5>
              </div>
              </div>
              <div className="startLearning d-flex">
                <img
                  src='/img/ct4.svg'
                  className="d-inline-block align-top me-4"
                  alt="Modern Physics images"
                />
                <div>
                  <h4 className="colorText1">Modern Physics</h4>
                  <h5 className="colorText3">3 Courses</h5>
                </div>
              </div>
              <div className="startLearning d-flex">
                <img
                  src='/img/ct1.svg'
                  className="d-inline-block align-top me-4"
                  alt="UI/UX Design images"
                />
                <div>
                  <h4 className="colorText1">UI/UX Design</h4>
                  <h5 className="colorText3">3 Courses</h5>
                </div>
              </div>
          </div>
        </Container>
      </section>
      <section className="homeFour">
        <Container className="my-5">
          <Row className="align-items-start">
            <Col md={6}>
              <img 
                src="./img/free-course-967x1024.png"
                className="img-fluid rounded mt-5"
                alt="Home-Image"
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
      <section className="homeFive">
        <Container className="my-5">
          <br/>
          <p className="colorText3 fw-bold">Popular Courses _________________________</p>
          <h1 className="colorText1 fw-bold mb-5">Choose Our <span className="colorText2 fw-bold">Top Courses</span></h1>
          <Row>
            <Col xs={12} lg={6} className="mb-4">
              <div className="topCourses">
                <div className=" d-flex">
                  <div className="priceCircle">$265</div>
                  <img
                    src="./img/pexels-karolina-grabowska-5882683.jpg"
                    className="d-inline-block align-top me-4"
                    alt="Business images"
                    width="40%"
                    height="auto"
                  />
                  <div className="p-3 mt-5">
                    <h6 className="textTop1 fw-bold" as={Link} to="/">Business</h6>
                    <h5 className="textTop2 fw-bold pt-3" as={Link} to="/">Financial Security Thinking And Principles Theory</h5>
                  </div>
                </div>
                <div className="p-3">
                  <p>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">6 Lessons</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-clock-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">4 hours</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-star-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">4.50</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-reception-4 me-2" 
                      viewBox="0 0 16 16">
                      <path d="M0 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">All Levels</span>
                </p>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6} className="mb-4">
              <div className="topCourses">
                <div className=" d-flex">
                  <div className="priceCircle">$250</div>
                  <img
                    src="./img/pexels-olia-danilevich-4974912-600x400.jpg"
                    className="d-inline-block align-top me-4"
                    alt="Finance images"
                    width="40%"
                    height="auto"
                  />
                  <div className="p-3 mt-5">
                    <h6 className="textTop1 fw-bold" as={Link} to="/">Finance</h6>
                    <h5 className="textTop2 fw-bold pt-3" as={Link} to="/">Professional Ceramic Moulding For Beginners</h5>
                  </div>
                </div>
                <div className="p-3 ">
                  <p>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">15 Lessons</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-clock-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">4 hours</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-star-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">5.00</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-reception-4 me-2" 
                      viewBox="0 0 16 16">
                      <path d="M0 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">All Levels</span>
                  </p>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6} className="mb-4">
              <div className="topCourses">
                <div className=" d-flex">
                  <div className="priceCircle">Free</div>
                  <img
                    src="./img/pexels-tiia-pakk-4350767.jpg"
                    className="d-inline-block align-top me-4"
                    alt="UI/UX Design images"
                    width="40%"
                    height="auto"
                  />
                  <div className="p-3 mt-5">
                    <h6 className="textTop1 fw-bold" as={Link} to="/">UI/UX Design</h6>
                    <h5 className="textTop2 fw-bold pt-3" as={Link} to="/">Basic Fundamentals Of Interior & Graphics Design</h5>
                  </div>
                </div>
                <div className="p-3 ">
                  <p>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">16 Lessons</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-clock-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">22 hours 30 minutes</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-star-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">5.00</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-reception-4 me-2" 
                      viewBox="0 0 16 16">
                      <path d="M0 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">Intermediate</span>
                  </p>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6} className="mb-4">
              <div className="topCourses">
                <div className=" d-flex">
                  <div className="priceCircle">Free</div>
                  <img
                    src="./img/pexels-pixabay-265667.jpg"
                    className="d-inline-block align-top me-4"
                    alt="Digital Program images"
                    width="40%"
                    height="auto"
                  />
                  <div className="p-3 mt-5">
                    <h6 className="textTop1 fw-bold" as={Link} to="/">Digital Program</h6>
                    <h5 className="textTop2 fw-bold pt-3" as={Link} to="/">WordPress For Beginners - Master WordPress</h5>
                  </div>
                </div>
                <div className="p-3 ">
                  <p>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">15 Lessons</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-clock-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">7 hours 30 minutes</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-star-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">4.33</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-reception-4 me-2" 
                      viewBox="0 0 16 16">
                      <path d="M0 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">Beginner</span>
                  </p>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6} className="mb-4">
              <div className="topCourses">
                <div className=" d-flex">
                  <div className="priceCircle">$300</div>
                  <img
                    src="./img/pexels-christina-morillo-1181359.jpg"
                    className="d-inline-block align-top me-4"
                    alt="Data Science images"
                    width="40%"
                    height="auto"
                  />
                  <div className="p-3 mt-5">
                    <h6 className="textTop1 fw-bold" as={Link} to="/">Data Science</h6>
                    <h5 className="textTop2 fw-bold pt-3" as={Link} to="/">The Complete Python Course For Beginner 2023</h5>
                  </div>
                </div>
                <div className="p-3 ">
                  <p>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">14 Lessons</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-clock-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">18 hours 20 minutes</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-star-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">4.00</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-reception-4 me-2" 
                      viewBox="0 0 16 16">
                      <path d="M0 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">Intermediate</span>
                  </p>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6} className="mb-4">
              <div className="topCourses">
                <div className=" d-flex">
                  <div className="priceCircle">Free</div>
                  <img
                    src="./img/pexels-caio-56759.jpg"
                    className="d-inline-block align-top me-4"
                    alt="UI/UX Design images"
                    width="40%"
                    height="auto"
                  />
                  <div className="p-3 mt-5">
                    <h6 className="textTop1 fw-bold" as={Link} to="/">UI/UX Design</h6>
                    <h5 className="textTop2 fw-bold pt-3" as={Link} to="/">Ultimate Photoshop Training: From Beginner</h5>
                  </div>
                </div>
                <div className="p-3 ">
                  <p>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-file-earmark-text-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">14 Lessons</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-clock-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">13 hours 20 minutes</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-star-fill me-2" 
                      viewBox="0 0 16 16">
                      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">3.33</span>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20"  
                      height="20"
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-reception-4 me-2" 
                      viewBox="0 0 16 16">
                      <path d="M0 11.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    <span className="colorText1 me-3 fw-bold">All Levels</span>
                  </p>
                </div>
              </div>
            </Col>
          </Row>
          <div className="d-flex justify-content-center">
            <Button className="btnTop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>View All Course</Button>
          </div>
        </Container>
      </section>
      <section className="homeSix">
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
      <section className="homeSeven">
        <div className="videoImg">
          <iframe
            src="https://www.youtube.com/embed/0KYxN1kJSb0"
            width="800"
            height="450"
            title="Youtube Video"
            allow="autoplay; encrypted-media"
          ></iframe>
        </div>
      </section>
      <section className="homeEight">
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
      <section className="homeNine">
        <Container className="my-5">
          <Row className="">
            <Col md={6} className="mb-4 mb-md-0">
              <h4 className="colorText3 fw-bold">Best Online Learning Platform</h4>
              <h1 className="colorText1 fw-bold">One Platfrom & Many <span className="colorText2">Courses</span> For You</h1>
              <p className="text-secondary">From blogs to emails to ad copies, auto-generate catchy, original, and high-converting copies in popular tones languages.</p>
              <p>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="30"
                  color="#2eca7f"
                  fill="currentColor" 
                  className="bi bi-check-square-fill me-3" 
                  viewBox="0 0 16 16">
                  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.75.75 0 0 1 1.08-.022z"/>
                </svg>
                 <span className="colorText1 fw-bold">9/10 Average Satisfaction Rate</span>
              </p>
              <p>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="30"
                  color="#2eca7f"
                  fill="currentColor" 
                  className="bi bi-check-square-fill me-3" 
                  viewBox="0 0 16 16">
                  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.75.75 0 0 1 1.08-.022z"/>
                </svg>
                 <span className="colorText1 fw-bold">96% Completitation Rate</span>
              </p>
              <p>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="30"
                  color="#2eca7f"
                  fill="currentColor" 
                  className="bi bi-check-square-fill me-3" 
                  viewBox="0 0 16 16">
                  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.75.75 0 0 1 1.08-.022z"/>
                </svg>
                 <span className="colorText1 fw-bold">Friendly Environment & Expert Teacher</span>
              </p>
              <Button className="btnBest fw-bold my-5" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore Our Courses →</Button>
            </Col>
            <Col md={6}>
              <img
                src="./img/about5.png"
                alt="Home-Image"
                className="img-fluid rounded"
              />
            </Col>
          </Row>
        </Container>
      </section>
      <section className="homeTen">
        <Container className="my-5">
          <p className="colorText3 fw-bold">Popular Courses _____________________</p>
          <h1 className="colorText1 fw-bold">Choose Our <span className="colorText2">Top Courses</span></h1>
          <Row className="my-5 g-4">
            <Col md={4}>
              <div className="popularCourses">
                <h3 className="colorText1 fw-bold">Free</h3>
                <h3 className="colorText1 fw-bold">$ 0</h3>
                <p className="text-secondary">/Month</p>
                <p className="colorText2 fw-bold">Upgrade as you need</p>
                <hr/>
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-journal mb-3" 
                      viewBox="0 0 16 16">
                      <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
                      <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    color="#2eca7f" 
                    fill="currentColor" 
                    class="bi bi-file-earmark mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5z"/>
                  </svg>  
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"  
                    color="#2eca7f" 
                    fill="currentColor" 
                    className="bi bi-lightbulb mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"                     
                    color="#2eca7f"   
                    fill="currentColor" 
                    className="bi bi-star mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"
                    color="#2eca7f"  
                    fill="currentColor" 
                    className="bi bi-image mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
                    <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    color="#2eca7f" 
                    fill="currentColor" 
                    className="bi bi-flag mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>      
                <Button className="mt-5 btnpoPularCourses" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Start Now</Button>
              </div>
            </Col>
            <Col md={4}>
              <div className="popularCourses">
                <h3 className="colorText1 fw-bold">Saver plan</h3>
                <h3 className="colorText1 fw-bold">$ 29</h3>
                <p className="text-secondary">/Month</p>
                <p className="colorText2 fw-bold">$ 348 Per Year</p>
                <hr/>
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-journal mb-3" 
                      viewBox="0 0 16 16">
                      <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
                      <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    color="#2eca7f" 
                    fill="currentColor" 
                    class="bi bi-file-earmark mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5z"/>
                  </svg>  
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"  
                    color="#2eca7f" 
                    fill="currentColor" 
                    className="bi bi-lightbulb mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16"                     
                      color="#2eca7f"   
                      fill="currentColor" 
                      className="bi bi-star mb-3" 
                      viewBox="0 0 16 16">
                      <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16"
                      color="#2eca7f"  
                      fill="currentColor" 
                      className="bi bi-image mb-3" 
                      viewBox="0 0 16 16">
                      <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
                      <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    color="#2eca7f" 
                    fill="currentColor" 
                    className="bi bi-flag mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>      
                <Button className="mt-5 btnpoPularCourses" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Start Now</Button>
              </div>
            </Col>
            <Col md={4}>
              <div className="popularCourses">
                <h3 className="colorText1 fw-bold">Unlimited plan</h3>
                <h3 className="colorText1 fw-bold">$ 49</h3>
                <p className="text-secondary">/Month</p>
                <p className="colorText2 fw-bold">$ 588 Per Year</p>
                <hr/>
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16" 
                      color="#2eca7f"
                      fill="currentColor" 
                      className="bi bi-journal mb-3" 
                      viewBox="0 0 16 16">
                      <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
                      <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                    <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    color="#2eca7f" 
                    fill="currentColor" 
                    class="bi bi-file-earmark mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5z"/>
                  </svg>  
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"  
                    color="#2eca7f" 
                    fill="currentColor" 
                    className="bi bi-lightbulb mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"                     
                    color="#2eca7f"   
                    fill="currentColor" 
                    className="bi bi-star mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16"
                    color="#2eca7f"  
                    fill="currentColor" 
                    className="bi bi-image mb-3" 
                    viewBox="0 0 16 16">
                    <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
                    <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z"/>
                  </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>    
                <div className="d-flex">
                  <div className="homeIcon">
                   <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16" 
                      color="#2eca7f" 
                      fill="currentColor" 
                      className="bi bi-flag mb-3" 
                      viewBox="0 0 16 16">
                      <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-secondary mx-2">Learn at your own pace</p>
                  </div>
                </div>      
                <Button className="mt-5 btnpoPularCourses" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Start Now</Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="homeEleven">
        <Container className="my-5">
          <h1 className="colorText1 fw-bold text-center">Subscripbe to our newsletter,</h1>
          <h1 className="colorText1 fw-bold text-center">We don't make any spam.</h1>
          <p className="text-secondary text-center">Lorem ipsum dolor sit amet consectetur adipisicing elitsed eiusmod tempor enim</p>
          <p className="text-secondary text-center">minim</p>
          <div className="centerInput">
            <div className="inputWithButton">
              <input className="inputEmail" type="email" placeholder="Enter Your Email Address" required ></input>
              <button type="submit">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  fill="currentColor" 
                  className="bi bi-send" 
                  viewBox="0 0 16 16">
                  <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </section>
      <section className="homeTwelve">
        <Container className="my-5">
          <p className="colorText3 fw-bold">News _________________</p>
          <h1 className="colorText1 fw-bold">Our Latest <span className="colorText2">Blogs</span></h1>
          <Row className="my-5 g-4">
            <Col md={4}>
              <div className="blogOne">
                <img
                  src="./img/pexels-thisisengineering-3862132-370x260.jpg"
                  alt="Blog 1"
                  className="img-fluid w-100"
                />
                <p className="text-secondary mt-5 mx-5">Jun 01, 2024 | <span className="colorText3 fw-bold">Technology</span></p>
                <h5 className="colorText1 fw-bold mx-5 textBlog">Professional Mobile Painting and Sculpting</h5>
                <Button className="btnBox mx-4 mb-5 fw-bold" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>READ More → </Button>
              </div>
            </Col>
            <Col md={4}>
              <div className="blogOne">
                <img
                  src="./img/pexels-thisisengineering-3861972-370x260.jpg"
                  alt="Blog 2"
                  className="img-fluid w-100"
                />
                <p className="text-secondary mt-5 mx-5">May 29, 2024 | <span className="colorText3 fw-bold">Programming</span></p>
                <h5 className="colorText1 fw-bold mx-5 textBlog">Professional Ceramic Moulding for Beginner</h5>
                <Button className="btnBox mx-4 mb-5 fw-bold" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>READ More → </Button>
              </div>
            </Col>
            <Col md={4} className="d-flex flex-column h-100 gap-4">
              <div className="blogOne">
                <p className="text-secondary mt-5 mx-5">May 29, 2024 | <span className="colorText3 fw-bold">Programming</span></p>
                <h5 className="colorText1 fw-bold mx-5 textBlog">Professional Ceramic Moulding for Beginner</h5>
                <Button className="btnBox mx-4 mb-5 fw-bold" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>READ More → </Button>
              </div>
              <div className="blogOne">
                <p className="text-secondary mt-5 mx-5">May 29, 2024 | <span className="colorText3 fw-bold">Programming</span></p>
                <h5 className="colorText1 fw-bold mx-5 textBlog">Professional Ceramic Moulding for Beginner</h5>
                <Button className="btnBox mx-4 mb-5 fw-bold" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>READ More → </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Home;