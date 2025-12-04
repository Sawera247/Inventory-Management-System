import React from "react";
import { useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function ProductDashboard() {
  const user = useSelector(s => s.auth.user);
  const products = useSelector(s => s.products.items);

  // Filter products for logged-in user
  const userProducts = products.filter(p => p.userId === user?.uid);

  // Prepare chart data
  const chartData = [
    { name: "Products Added", count: userProducts.length },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card flex flex-col p-4 sm:p-5">
          <h2 className="text-lg font-semibold mb-2">Your Products</h2>
          <p className="text-[#B0B0B0] mb-4">
            {userProducts.length} / 10 products
          </p>
          <div className="w-full h-60 sm:h-72 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid stroke="#333" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#FF6B6B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
