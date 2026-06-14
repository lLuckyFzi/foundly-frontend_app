import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { itemStatistics } from "@/data/dashboard";

const StatisticsChart = () => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm min-h-[320px] flex flex-col justify-between">
      <h3 className="text-lg font-bold text-gray-800 mb-4 m-0">
        Statistik Barang
      </h3>

      <div className="h-[250px] w-full mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={itemStatistics} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
            <Legend verticalAlign="top" height={36} iconType="circle" />
            <Line
              type="monotone"
              dataKey="barangTemuan"
              stroke="#3415b8"
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Barang Temuan"
            />
            <Line
              type="monotone"
              dataKey="barangLaporan"
              stroke="#11998E" // Disesuaikan menggunakan warna teal utama kampus agar selaras
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Barang Laporan"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatisticsChart;