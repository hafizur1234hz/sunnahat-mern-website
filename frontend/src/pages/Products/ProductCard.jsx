import { Link } from "react-router-dom";
import { AiOutlineShopping, AiOutlineShoppingCart } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { toast } from "react-toastify";
import HeartIcon from "./HeartIcon";

function ProductCard({ p }) {
  const dispatch = useDispatch();

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
    toast.success("Item added successfully");
  };

  return (
    <div className="max-w-[283px] relative bg-[!1A1A1A] rounded-lg shadow dark:bg-orange-200 dark:border-x-gray-700">
      <section className="relative">
        <Link to={`/product/${p._id}`}>
          <span className="absolute top-3 left-3 bg-orange-200 text-orange-500 text-sm font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-[#FF3D00] dark:text-[#4d1200]">
            rating: {p?.rating}
          </span>
          <img
            className="cursor-pointer w-full"
            src={p.image}
            alt={p.name}
            style={{ height: "323px", width: "283px", objectFit: "cover" }}
          />

          <div className="p-5">
            <h5 className="mb-2 text-xl font-semibold text-black dark:text-gray-900">
              {p?.name}
            </h5>

            <p className="mb-3 font-normal text-gray-400">
              {p?.description?.substring(0, 60)}...
            </p>
          </div>
        </Link>
        <HeartIcon product={p} />
      </section>

      <section className="p-5 flex justify-between">
        <p className="text-black font-bold text-xl">
          {p?.price?.toLocaleString("bn-BD", {
            style: "currency",
            currency: "BDT",
          })}
        </p>

        <div className="flex">
          <button
            className="p-1 rounded-full bg-orange-400"
            onClick={() => addToCartHandler(p, 1)}
          >
            <AiOutlineShopping size={23} />
          </button>

          <button className="p-1 rounded-full bg-[#FF3D00] ml-3">কিনুন</button>
        </div>
      </section>
    </div>
  );
}

export default ProductCard;
