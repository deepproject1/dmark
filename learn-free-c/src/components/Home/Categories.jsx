import { FaMobile, FaTshirt, FaBook } from "react-icons/fa";
import { GiRunningShoe, GiKitchenScale } from "react-icons/gi";
import { MdToys } from "react-icons/md";
import { BsSmartwatch } from "react-icons/bs";

const Categories = () => {
  const categories = [
    { icon: <FaMobile size={20} />, name: "Smartphones" },
    { icon: <FaTshirt size={20} />, name: "Fashion" },
    { icon: <GiRunningShoe size={20} />, name: "Footwear" },
    { icon: <BsSmartwatch size={20} />, name: "Wearables" },
    { icon: <FaBook size={20} />, name: "Books" },
    { icon: <MdToys size={20} />, name: "Toys" },
    { icon: <GiKitchenScale size={20} />, name: "Kitchen" },
  ];

  return (
    <div className="py-6 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Title (optional) */}
        {/* <h2 className="text-xl font-semibold mb-6 text-gray-800 text-center">Shop by Category</h2> */}

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 justify-items-center">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-3 rounded-lg hover:bg-blue-50 hover:shadow-md hover:scale-105 transition-all duration-200 ease-in-out cursor-pointer"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-blue-100 rounded-full text-blue-600 mb-2">
                {category.icon}
              </div>
              <span className="text-[11px] sm:text-sm text-center font-medium text-gray-700">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
