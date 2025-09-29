import { Link } from "react-router-dom";
import "../styles/pages/Home.css";

/** Landing page (Bootstrap only, React-friendly) */
export default function Home() {
  return (
    <div className="home-page">
      {/* Hero carousel */}
      <section className="hero">
        <div id="homeHero" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                className="d-block w-100 hero-img"
                src="//sheananda.co.il/cdn/shop/files/banner_1_1_1.png?v=1712312357&width=1455"
                alt="חומרי גלם איכותיים לנרות"
              />
              <div className="carousel-caption text-end">
                <p className="h6 mb-1">חומרי גלם איכותיים לנרות</p>
                <h1 className="h2 fw-bold mb-3">
                  הכנת נרות זה פשוט וכיף לכל המשפחה
                </h1>
              </div>
            </div>

            <div className="carousel-item">
              <img
                className="d-block w-100 hero-img"
                src="//sheananda.co.il/cdn/shop/files/banner_2_1_1.png?v=1712312388&width=1455"
                alt="שמני ריח איכותיים"
              />
              <div className="carousel-caption text-end">
                <p className="h6 mb-1">שמני ריח איכותיים</p>
                <h2 className="h3 fw-bold mb-3">מגוון ענק לנרות</h2>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#homeHero"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">הקודם</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#homeHero"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">הבא</span>
          </button>
        </div>
      </section>

      {/* Featured products (example cards) */}
      <section className="py-5">
        <div className="container">
          <h2 className="h3 mb-4 text-center">חדש באתר</h2>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
            {[
              {
                title: "מילוי למפיץ ריח - יסמין",
                img: "//sheananda.co.il/cdn/shop/files/noamonsalomon_reed_diffuser_jasmine_oil_product_image_88528592-4b2a-4140-ae3b-834109bc5eeb.png?v=1738412588&width=600",
              },
              {
                title: "מילוי למפיץ ריח - אמבר יוקרתי",
                img: "//sheananda.co.il/cdn/shop/files/noamonsalomon_reed_diffuser_amber_oil_product_image_f3d1b424-af3b-41e1-83d1-3a1394127c9d.png?v=1738412583&width=600",
              },
              {
                title: "שעוות סויה JustWax S300",
                img: "//sheananda.co.il/cdn/shop/files/justwax-s300--1.jpg?v=1740308934&width=800",
              },
              {
                title: "מקלות כותנה למפיצי ריח",
                img: "//sheananda.co.il/cdn/shop/files/23--1.jpg?v=1740309062&width=600",
              },
            ].map((p, i) => (
              <div className="col" key={i}>
                <Link
                  to="/catalog"
                  className="card h-100 text-reset text-decoration-none"
                >
                  <img
                    src={p.img}
                    className="card-img-top object-fit-cover"
                    alt={p.title}
                  />
                  <div className="card-body">
                    <h3 className="h6 mb-1">{p.title}</h3>
                    <div className="text-muted small">
                      בדוק את המחירים בקטלוג
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="py-4 bg-white border-top border-bottom">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-3 g-3">
            <div className="col">
              <div className="feature-card d-flex align-items-center gap-3 p-3 rounded">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-truck"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2" />
                </svg>
                <div>
                  <div className="fw-semibold">משלוחים מהירים לכל הארץ</div>
                  <div className="text-muted small">חינם מעל 499 ₪</div>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="feature-card d-flex align-items-center gap-3 p-3 rounded">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-house-heart"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 6.982C9.664 5.309 13.825 8.236 8 12 2.175 8.236 6.336 5.309 8 6.982" />
                  <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.707L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.646a.5.5 0 0 0 .708-.707L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z" />
                </svg>
                <div>
                  <div className="fw-semibold">ייצור מקומי בעבודת יד</div>
                  <div className="text-muted small">טרי לכל הזמנה</div>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="feature-card d-flex align-items-center gap-3 p-3 rounded">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-shield-check"
                  viewBox="0 0 16 16"
                >
                  <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625 11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56" />
                  <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0" />
                </svg>
                <div>
                  <div className="fw-semibold">תשלום מאובטח</div>
                  <div className="text-muted small">כרטיס אשראי וקבלות</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
