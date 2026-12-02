import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import Countdown from "../Countdown";

const API =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [visible, setVisible] = useState(8);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    setVisible(8);

    const url = filter ? `${API}?filter=${filter}` : API;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (!ignore) setItems(data);
      })
      .catch(() => {
        if (!ignore) setError("Something went wrong. Please try again.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [filter]);

  useEffect(() => {
    AOS.refreshHard();
  }, [loading, visible, items]);

  return (
    <>
      <div data-aos="fade-up">
        <select
          id="filter-items"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {error && (
        <div className="col-md-12">
          <p className="text-center">{error}</p>
        </div>
      )}

      {loading
        ? [...Array(8)].map((_, index) => (
            <div
              key={index}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <div className="nft__item">
                <div className="sk sk-circle" style={{ width: 50, height: 50 }}></div>
                <div
                  className="sk"
                  style={{ width: "100%", aspectRatio: "1 / 1", marginTop: 12 }}
                ></div>
                <div
                  className="sk"
                  style={{ width: "70%", height: 16, marginTop: 14 }}
                ></div>
                <div
                  className="sk"
                  style={{ width: "40%", height: 14, marginTop: 8 }}
                ></div>
              </div>
            </div>
          ))
        : items.slice(0, visible).map((item, index) => (
            <div
              key={item.id}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
            >
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link to={`/author/${item.authorId}`}>
                    <img className="lazy" src={item.authorImage} alt="" />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>

                <Countdown expiryDate={item.expiryDate} />

                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>
                        <a href="" target="_blank" rel="noreferrer">
                          <i className="fa fa-facebook fa-lg"></i>
                        </a>
                        <a href="" target="_blank" rel="noreferrer">
                          <i className="fa fa-twitter fa-lg"></i>
                        </a>
                        <a href="">
                          <i className="fa fa-envelope fa-lg"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <Link to={`/item-details/${item.nftId}`}>
                    <img
                      src={item.nftImage}
                      className="lazy nft__item_preview"
                      alt={item.title}
                    />
                  </Link>
                </div>

                <div className="nft__item_info">
                  <Link to={`/item-details/${item.nftId}`}>
                    <h4>{item.title}</h4>
                  </Link>
                  <div className="nft__item_price">{item.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

      {!loading && !error && visible < items.length && (
        <div className="col-md-12 text-center">
          <Link
            to=""
            id="loadmore"
            className="btn-main lead"
            onClick={(e) => {
              e.preventDefault();
              setVisible((count) => count + 4);
            }}
          >
            Load more
          </Link>
        </div>
      )}
    </>
  );
};

export default ExploreItems;