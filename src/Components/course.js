import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";
import React, { useState } from "react";

function Courses(){
    const [selected, setSelected] = useState("Release Date (newest first)");
    return(
        <div className="coursePage">
            <section className="courseOne">
                <Container className="my-5">
                    <h1 className="colorText1 fw-bold text-center my-5">Courses</h1>
                    <div className="fw-bold firstBox">
                        <Link to="/" className="colorText4">Home</Link>
                        <span className="colorText1"> / Courses</span>
                    </div>
                </Container>
            </section>
            <section className="courseTwo">
                <Container className="my-5">
                     <Dropdown align="end" className="text-end">
                        <Dropdown.Toggle className="dropdownCourse">
                            {selected}
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => setSelected("Release Date (newest first)")}>Release Date (newest first)</Dropdown.Item>
                            <Dropdown.Item onClick={() => setSelected("Release Date (oldest first)")}>Release Date (oldest first)</Dropdown.Item>
                            <Dropdown.Item onClick={() => setSelected("Course Title (a-z)")}>Course Title (a-z)</Dropdown.Item>
                            <Dropdown.Item onClick={() => setSelected("Course Title (z-a)")}>Course Title (z-a)</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                    <Row className="my-5 g-4">
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">$265</div>
                                <img
                                    src="./img/pexels-karolina-grabowska-5882683.jpg"
                                    alt="Course 1"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Business</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Financial Security Thinking And Principles Theory</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">6 Lessons</span>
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
                                <span className="colorText1 me-3 ">4 hours</span>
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
                                <span className="colorText1 me-3 ">4.50</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">$250</div>
                                <img
                                    src="./img/pexels-olia-danilevich-4974912-600x400.jpg"
                                    alt="Course 2"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Finance</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Professional Ceramic Moulding For Beginners</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">15 Lessons</span>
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
                                <span className="colorText1 me-3 ">4 hours</span>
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
                                <span className="colorText1 me-3 ">5.00</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-tiia-pakk-4350767.jpg"
                                    alt="Course 3"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >UI/UX Design</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Basic Fundamentals Of Interior & Graphics Design</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">16 Lessons</span>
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
                                <span className="colorText1 me-3 ">22 hours 30 minutes</span>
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
                                <span className="colorText1 me-3 ">5.00</span>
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
                        </Col>
                         <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-pixabay-265667.jpg"
                                    alt="Course 5"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Digital Program</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">WordPress For Beginners - Master WordPress</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">15 Lessons</span>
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
                                <span className="colorText1 me-3 ">7 hours 30 minutes</span>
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
                                <span className="colorText1 me-3 ">4.33</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">$300</div>
                                <img
                                    src="./img/pexels-christina-morillo-1181359.jpg"
                                    alt="Course 5"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Data Science</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">The Complete Python Course For Beginner 2023</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">14 Lessons</span>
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
                                <span className="colorText1 me-3 ">18 hours 20 minutes</span>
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
                                <span className="colorText1 me-3 ">4.00</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-caio-56759.jpg"
                                    alt="Course 6"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >UI/UX Design</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Ultimate Photoshop Training: From Beginner</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">14 Lessons</span>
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
                                <span className="colorText1 me-3 ">13 hours 20 minutes</span>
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
                                <span className="colorText1 me-3 ">3.33</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-eugene-capon-1261823.jpg"
                                    alt="Course 7"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Modern Physics</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">User Experience Design Essentials Xd UI UX Design</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">15 Lessons</span>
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
                                <span className="colorText1 me-3 ">10 hours 40 minutes</span>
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
                                <span className="colorText1 me-3 ">4.50</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">$180</div>
                                <img
                                    src="./img/pexels-josh-sorenson-1714202.jpg"
                                    alt="Course 8"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Modern Physics</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Basic Fundamentals Of Interior & Graphics Design</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">16 Lessons</span>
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
                                <span className="colorText1 me-3 ">15 hours 20 minutes</span>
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
                                <span className="colorText1 me-3 ">5.00</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-mikael-blomkvist-6476595.jpg"
                                    alt="Course 9"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Finance</button>
                                <button className="courseBtn" >Modern Physics</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Basic Fundamentals Of Interior & Graphics Design</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">14 Lessons</span>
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
                                <span className="colorText1 me-3 ">2 hours 20 minutes</span>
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
                                <span className="colorText1 me-3 ">4.00</span>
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
                                <span className="colorText1 me-3 fw-bold">Expert</span>
                            </p>
                            </div>
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-pixabay-356056.jpg"
                                    alt="Course 10"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >Digital Program</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Increasing Engagement With Instagram & Facebook</h4>
                                <p className="courseIcon">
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
                                <span className="colorText1 me-3">14 Lessons</span>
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
                                <span className="colorText1 me-3 ">3 hours 20 minutes</span>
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
                                <span className="colorText1 me-3 ">4.50</span>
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
                        </Col>
                        <Col sm={12} md={4}>
                            <div className="courseBox">
                                <div className="priceCircle">Free</div>
                                <img
                                    src="./img/pexels-pew-nguyen-153729021.jpg"
                                    alt="Course 11"
                                    className="img-fluid w-100"
                                />
                                <button className="courseBtn" >UI/UX Design</button>
                                <h4 className="fw-bold mx-4 colorText1 textCourse">Introduction To Color Theory & Basic UI/UX</h4>
                                <p className="courseIcon">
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
                                    <span className="colorText1 me-3">15 Lessons</span>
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
                                    <span className="colorText1 me-3 ">17 hours 20 minutes</span>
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
                                    <span className="colorText1 me-3 ">4.33</span>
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
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
}

export default Courses;