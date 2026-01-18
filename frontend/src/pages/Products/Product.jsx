import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";

const Product = ({ product }) => {
  return (
    <div className="w-[20rem] ml-[2rem] p-3 relative">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-[20rem] rounded"
        />
        <HeartIcon product={product} />
      </div>

      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h2 className="flex justify-between items-center">
            <div className="text-lg">{product.name}</div>
            <span className="bg-[#ffddd3] text-[#FF3D00] text-sm font-medium px-2.5 mr-2 py-0.5 rounded-full dark:bg-[#e73600] dark:text-[#ffded4]">
              {product.price} tk
            </span>
          </h2>
        </Link>
      </div>
    </div>
  );
};

export default Product;
