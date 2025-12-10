import React from 'react';

function Card({ item }) {
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card bg-base-100 dark:bg-slate-800 dark:text-white w-92 shadow-xl hover:scale-105 duration-200 border dark:border-slate-700">
          
          <figure className="bg-white dark:bg-slate-700">
            <img
              src={item.image}
              alt={item.name}
              className="dark:opacity-90"
            />
          </figure>

          <div className="card-body">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary dark:bg-pink-600 dark:text-white">
                {item.category}
              </div>
            </h2>

            <p className="dark:text-gray-300">{item.title}</p>

            <div className="card-actions justify-between">
              <div className="badge badge-outline dark:border-gray-400 dark:text-gray-300">
                ${item.price}
              </div>

              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] border-pink-500 dark:border-pink-400 hover:bg-pink-500 dark:hover:bg-pink-600 hover:text-white duration-200">
                Buy Now
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
