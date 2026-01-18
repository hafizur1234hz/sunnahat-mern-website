import { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import { useGetUsersQuery } from "../../redux/api/usersApiSlice";
import {
  useGetTotalOrdersQuery,
  useGetTotalSalesByDateQuery,
  useGetTotalSalesQuery,
} from "../../redux/api/orderApiSlice";

import AdminMenu from "./AdminMenu";
import OrderList from "./OrderList";
import Loader from "../../components/Loader";

function AdminDashboard() {
  const { data: sales, isLoading } = useGetTotalSalesQuery();
  const { data: customers, isLoading: loading } = useGetUsersQuery();
  const { data: orders, isLoading: loadingTwo } = useGetTotalOrdersQuery();
  const { data: salesDetail } = useGetTotalSalesByDateQuery();

  const [state, setState] = useState({
    options: {
      chart: {
        type: "line",
      },

      tooltip: {
        theme: "dark",
      },
      colors: ["#87d0ff"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Sales Trend",
        align: "left",
      },
      grid: {
        borderColor: "#ccc",
      },
      markers: {
        size: 1,
      },
      xaxis: {
        categories: [],
        title: {
          text: "Date",
        },
      },
      yaxis: {
        title: {
          text: "Sales",
        },
        min: 0,
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetX: -5,
        offsetY: -25,
      },
    },
    series: [{ name: "Sales", data: [] }],
  });

  useEffect(() => {
    if (salesDetail) {
      const formattedSalesDate = salesDetail.map((item) => ({
        x: item._id,
        y: item.totalSales,
      }));

      setState((prevState) => ({
        ...prevState,
        options: {
          ...prevState.options,
          xaxis: {
            categories: formattedSalesDate.map((item) => item.x),
          },
        },

        series: [
          { name: "Sales", data: formattedSalesDate.map((item) => item.y) },
        ],
      }));
    }
  }, [salesDetail]);

  return (
    <>
      <AdminMenu />

      <section className="xl:ml-[4rem] md:ml-[0rem]">
        <div className="w-[80%] flex justify-around flex-wrap">
          <div className="mt-5 rounded-lg bg-black p-5 w-[20rem]">
            <div className="font-bold text-white rounded-full w-[3rem] bg-[#FF3D00] text-center p-3">
              TK
            </div>

            <p className="mt-5 text-white">Sales</p>
            <h1 className="text-xl text-white font-bold">
              TK {isLoading ? <Loader /> : sales.totalSales.toFixed(2)}
            </h1>
          </div>
          <div className="mt-5 rounded-lg bg-black p-5 w-[20rem]">
            <div className="font-bold text-white rounded-full w-[3rem] bg-[#FF3D00] text-center p-3">
              TK
            </div>

            <p className="mt-5 text-white">Customers</p>
            <h1 className="text-xl text-white font-bold">
              {isLoading ? <Loader /> : customers?.length}
            </h1>
          </div>
          <div className="mt-5 rounded-lg bg-black p-5 w-[20rem]">
            <div className="font-bold text-white rounded-full w-[3rem] bg-[#FF3D00] text-center p-3">
              TK
            </div>

            <p className="mt-5 text-white">All Orders</p>
            <h1 className="text-xl text-white font-bold">
              {isLoading ? <Loader /> : orders?.totalOrders}
            </h1>
          </div>
        </div>

        <div className="ml-[10rem] mt-[4rem]">
          <Chart
            options={state.options}
            series={state.series}
            type="bar"
            width="70%"
          />
        </div>

        <div className="mt-[4rem]">
          <OrderList />
        </div>
      </section>
    </>
  );
}

export default AdminDashboard;
