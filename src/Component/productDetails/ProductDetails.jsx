import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import style from "./style.module.scss";
import Loading from "../Loading/Loading";
import { Helmet } from "react-helmet";

export default function ProductDetails() {
  let { id } = useParams();

  const [Loader, setLoader] = useState(true);
  const [detailsData, setDetailsData] = useState([]);

  async function getDetailsData(productId) {
    try {
      let { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${productId}`
      );
      setDetailsData(data.meals);
      setLoader(false);
    } catch (err) {
      setLoader(false);
    }
  }

  useEffect(() => {
    getDetailsData(id);
  }, [id]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Details</title>
      </Helmet>

      {Loader ? (
        <Loading />
      ) : (
        <>
          {detailsData.map((category) => (
            <React.Fragment key={category.idMeal}>
              <h1 className={`${style.styleMain} mt-10 text-orange-500`}>
                {category.strIngredient1}
              </h1>

              <div className="flex flex-wrap">
                <div className="lg:w-1/3 mt-10">
                  <img
                    src={category.strMealThumb}
                    className="w-full rounded-[30px]"
                    alt={category.strIngredient1}
                  />
                  <div className="flex justify-center items-center mt-6">
                    <a
                      className="ps-5 pe-5 pt-2 pb-2 me-4 bg-red-500 text-white rounded-md"
                      href={category.strYoutube}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="me-2">
                        <i className="fa-brands fa-youtube"></i>
                      </span>
                      Youtube
                    </a>
                    <a
                      className="ps-5 pe-5 pt-2 pb-2 bg-green-500 text-white rounded-md"
                      href={category.strSource}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>
                        <i className="fa-solid fa-globe"></i>
                      </span>{" "}
                      Source
                    </a>
                  </div>
                </div>

                <div className="w-full md:w-full lg:w-1/3 mt-10 ps-6">
                  <p>{category.strInstructions}</p>
                </div>

                <div className="w-full m-auto md:w-full lg:w-1/3 mt-10 ps-3">
                  <div className="bg-white p-5 rounded-[20px]">
                    <h1 className={`${style.borderBo} pb-2`}>Ingredients</h1>

                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                      const ingredient = category[`strIngredient${i}`];
                      const measure = category[`strMeasure${i}`];
                      return (
                        ingredient && (
                          <div
                            key={`${category.idMeal}-${i}`}
                            className="flex justify-between mb-2 border-b-[2px] pb-2"
                          >
                            <span>{ingredient}</span>
                            <span>{measure}</span>
                          </div>
                        )
                      );
                    })}
                  </div>
                </div>
              </div>
            </React.Fragment>
          ))}
        </>
      )}
    </>
  );
}
