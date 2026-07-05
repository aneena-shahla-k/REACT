import React from 'react'
import "./Category.css"
import img1 from "./Images/cat-chair.jpg"
import img2 from "./Images/cat-sofa.jpg"
import img3 from "./Images/cat-table.jpg"
import img4 from "./Images/cat-bed.jpg"


export default function Category() {
  return (
    <div>
         <section className="category-section py-5">
            <div className="container text-center">

                <div className="section-title mb-5 mt-5">
                    <small>SHOP BY CATEGORIES</small>
                    <h2 className="mt-2">Popular Categories</h2>
                </div>

                <div className="row justify-content-center">

  <div className="category-box col-lg-3 col-md-6">
    <div className="image-border">
      <a href="3.1-chair.html">
        <img src={img1} alt="Chair" />
      </a>
    </div>
    <div className="category-name">Chair</div>
  </div>

  <div className="category-box col-lg-3 col-md-6">
    <div className="image-border">
      <a href="3.2-sofa.html">
        <img src={img2} alt="Sofa" />
      </a>
    </div>
    <div className="category-name">Sofa</div>
  </div>

  <div className="category-box col-lg-3 col-md-6">
    <div className="image-border">
      <a href="3.5-table.html">
        <img src={img3} alt="Table" />
      </a>
    </div>
    <div className="category-name">Table</div>
  </div>

  <div className="category-box col-lg-3 col-md-6">
    <div className="image-border">
      <a href="3.4-bed.html">
        <img src={img4} alt="Bed" />
      </a>
    </div>
    <div className="category-name">Bed</div>
  </div>

</div>


                <div>
                    <a href="3-collection.html" className="btn btn-view mt-3">View More</a>
                </div>
            </div>
        </section>
    </div>
  )
}
