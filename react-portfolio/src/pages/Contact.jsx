import "./Contact.css";
export default function Contact() {
  return (
    <>
      <body>
        <div
          className="container mt-5 w-50 mb-5 d-flex justify-content-center "
          id="Con-1"
        >
          <div
            className="h1 m-5 d-flex justify-content-center col-12 col-sm-12  col-md-12 "
            id="Con-2"
          >
            <u>CONTACT US</u>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div
              className="col-md-6 mb-5 d-flex justify-content-center 
          "
            >
              <div className="card bg-black">
                <img src="about-images.webp" alt="man" />
              </div>
            </div>
            <div className="col-md-6 mb-5 bg-black ">
              <div className="card ">
                {" "}
                <img src="hope.jpg" alt="" />
              </div>
            </div>
            <div className="row m-2">
              <col-12-md-12 m-5>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                  aliquid ipsam unde nemo perspiciatis voluptatibus modi?
                  Officiis, nostrum enim ipsa placeat non ipsam optio facere
                  voluptatum, quae nesciunt eaque doloremque. <br />
                  Officia alias illo placeat rem, exercitationem iusto aliquam
                  optio. Sapiente culpa autem amet consequuntur mollitia dolores
                  praesentium quae debitis tempore, illo fugit quisquam aperiam
                  corrupti provident, voluptate dolorum magnam totam. <br />
                  Sint accusamus dolorem voluptatibus aut sit commodi ipsam!
                  Ratione obcaecati quis blanditiis quo libero similique
                  explicabo odit quaerat, aut facilis error ea velit, eaque quae
                  iste delectus inventore dicta. Nam. <br />
                  Cum, impedit. Cum quis voluptate explicabo atque? Expedita
                  nulla cumque minus iste corrupti, ab impedit officia error,
                  voluptatum unde tempore ad sint vitae, repudiandae illo optio?
                  At odio ea aut! <br />
                  Deserunt, ab, in earum cumque iusto ipsam obcaecati eum
                  ducimus iste qui, odit vero incidunt! Molestias sequi ut velit
                  odit tenetur consectetur suscipit in consequatur commodi
                  totam. Illum, quasi rerum. <br />
                  Dolore, suscipit incidunt necessitatibus libero recusandae
                  consequuntur sed id qui optio! Porro voluptatibus eaque ad
                  nobis perferendis, repellat, perspiciatis obcaecati voluptates
                  eum, possimus error sapiente doloribus reiciendis itaque
                  debitis deleniti. <br />
                  Quam temporibus quis nulla eaque laboriosam ullam quos dicta
                  obcaecati magni, facilis odit porro sequi voluptates
                  voluptatum consequuntur, suscipit deleniti beatae tenetur,
                  repellendus ipsum? Ipsa esse aspernatur quod tempore sed!
                </p>
              </col-12-md-12>
            </div>
          </div>
          <div className="container d-flex justify-content-center">
            <div className="container  d-flex justify-content-center w-50 ">
              <div
                className="h1 d-flex justify-content-center col-12 col-sm-12  col-md-12 m-5  "
                id="Con-3"
              >
                <u> CONTACT US</u>
              </div>
            </div>
          </div>
          <div className="container m-5 d-flex justify-content-center col-12 col-sm-12 col-md-12 ">
            <form
              action=""
              className="container d-flex justify-content-center col-12 col-sm-12 col-md-12 "
              id="faith"
            >
              <div
                className="row d-flex justify-content-center
              w-75 pe-5"
              >
                <div className="col-12 col-sm-12 col-md-12">
                  <label
                    htmlFor=""
                    className="form-label "
                    style={{ color: "white" }}
                  >
                    Name
                  </label>
                  <input type placeholder="Name " className="form-control" />
                  <label
                    htmlFor=""
                    className="form-label"
                    style={{ color: "white" }}
                  >
                    Contact
                  </label>
                  <input type placeholder="Contact " className="form-control" />
                  <label
                    htmlFor=""
                    className="form-label"
                    style={{ color: "white" }}
                  >
                    Address
                  </label>
                  <input type placeholder="Address " className="form-control" />
                </div>
              </div>
            </form>
          </div>
          <div className="container d-flex justify-content-center mb-5">
            <div className="row">
              <div className="col-12 col-md-12 col-sm-12">
                <button className="btn  " id="btt">
                  <a href="" style={{ color: "black", fontWeight: "bold" }}>
                    Contact Us
                  </a>
                </button>
              </div>
            </div>
          </div>
        </div>
      </body>
    </>
  );
}
