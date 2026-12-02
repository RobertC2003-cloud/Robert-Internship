import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const TopSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setSellers(data);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [loading]);

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-up">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="col-md-12">
            <ol className="author_list" data-aos="fade-up">
              {loading
                ? [...Array(12)].map((_, index) => (
                    <li key={index}>
                      <div className="author_list_pp">
                        <div
                          className="sk sk-circle"
                          style={{ width: 50, height: 50 }}
                        ></div>
                      </div>
                      <div className="author_list_info">
                        <div
                          className="sk"
                          style={{ width: 120, height: 16, marginBottom: 8 }}
                        ></div>
                        <div className="sk" style={{ width: 60, height: 12 }}></div>
                      </div>
                    </li>
                  ))
                : sellers.map((seller) => (
                    <li key={seller.id}>
                      <div className="author_list_pp">
                        <Link to={`/author/${seller.authorId}`}>
                          <img
                            className="lazy pp-author"
                            src={seller.authorImage}
                            alt={seller.authorName}
                          />
                          <i className="fa fa-check"></i>
                        </Link>
                      </div>
                      <div className="author_list_info">
                        <Link to={`/author/${seller.authorId}`}>
                          {seller.authorName}
                        </Link>
                        <span>{seller.price} ETH</span>
                      </div>
                    </li>
                  ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;