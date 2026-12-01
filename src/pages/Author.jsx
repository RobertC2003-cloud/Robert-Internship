import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    let ignore = false;
    window.scrollTo(0, 0);
    setLoading(true);
    setError("");
    setFollowing(false);

    fetch(
      `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (!ignore) setAuthor(data);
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
  }, [authorId]);

  const notFound =
    !loading && !error && (!author || Object.keys(author).length === 0);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            {error && <p className="text-center">{error}</p>}
            {notFound && <p className="text-center">Author not found.</p>}

            {loading && (
              <div className="row">
                <div className="col-md-12">
                  <div className="d-flex align-items-center" style={{ gap: 20 }}>
                    <div
                      className="sk sk-circle"
                      style={{ width: 120, height: 120 }}
                    ></div>
                    <div>
                      <div
                        className="sk"
                        style={{ width: 220, height: 20, marginBottom: 10 }}
                      ></div>
                      <div className="sk" style={{ width: 140, height: 14 }}></div>
                    </div>
                  </div>
                </div>
                {[...Array(8)].map((_, index) => (
                  <div
                    className="col-lg-3 col-md-6 col-sm-6 col-xs-12 mt-4"
                    key={index}
                  >
                    <div
                      className="sk"
                      style={{ width: "100%", aspectRatio: "1 / 1" }}
                    ></div>
                    <div
                      className="sk"
                      style={{ width: "70%", height: 16, marginTop: 12 }}
                    ></div>
                    <div
                      className="sk"
                      style={{ width: "40%", height: 14, marginTop: 8 }}
                    ></div>
                  </div>
                ))}
              </div>
            )}

            {!loading && !error && !notFound && (
              <div className="row">
                <div className="col-md-12">
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <img src={author.authorImage} alt={author.authorName} />
                        <i className="fa fa-check"></i>
                        <div className="profile_name">
                          <h4>
                            {author.authorName}
                            <span className="profile_username">@{author.tag}</span>
                            <span id="wallet" className="profile_wallet">
                              {author.address}
                            </span>
                            <button
                              id="btn_copy"
                              title="Copy Text"
                              onClick={() =>
                                navigator.clipboard.writeText(author.address)
                              }
                            >
                              Copy
                            </button>
                          </h4>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          {Number(author.followers) + (following ? 1 : 0)} followers
                        </div>
                        <Link
                          to="#"
                          className="btn-main"
                          onClick={(e) => {
                            e.preventDefault();
                            setFollowing((prev) => !prev);
                          }}
                        >
                          {following ? "Unfollow" : "Follow"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="de_tab tab_simple">
                    <AuthorItems
                      nftCollection={author.nftCollection}
                      authorImage={author.authorImage}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;