import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";

const SmallProduct = ({ product }) => {
  return (
    <div className="w-[283px] ml-[2rem] p-3">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-[200px] object-cover rounded"
        />

        <HeartIcon product={product} />

        <div className="p-54 mt-3">
          <Link to={`/product/${product._id}`}>
            <h2 className="flex justify-between items-center">
              <div>{product.name}</div>
              <span className="bg-[#FF3D00] text-white text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-[#ff4911] dark:text-[#fff7f4]">
                {product.price} tk
              </span>
            </h2>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SmallProduct;
