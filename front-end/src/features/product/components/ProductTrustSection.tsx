import { Truck } from "lucide-react";
import { ShieldCheck } from "lucide-react";
import { RotateCcw } from "lucide-react";

export function ProductTrustSection() {
  return (
    <div className="bg-gray-50 py-3 px-6 rounded-lg mt-10 flex items-center shadow-md">
      <div className="flex flex-col  gap-6 ">
        <div className="flex flex-row items-center gap-x-2">
          <Truck size={22} className="text-primary" />
          <div className="flex flex-col ml-2 text-sm">
            <p>Estimasi pengiriman</p>
            <p className="opacity-50 text-xs">2-4 hari kerja (Jabodetabek)</p>
          </div>
        </div>
        <div className="flex flex-row items-center gap-x-2">
          <ShieldCheck size={22} className="text-primary" />
          <div className="flex flex-col ml-2 text-sm">
            <p>Garansi kualitas</p>
            <p className="opacity-50 text-xs">Produk asli 100%</p>
          </div>
        </div>
        <div className="flex flex-row items-center gap-x-2">
          <RotateCcw size={22} className="text-primary" />
          <div className="flex flex-col ml-2 text-sm">
            <p>Pengembalian mudah</p>
            <p className="opacity-50 text-xs">30 hari pengembalian gratis</p>
          </div>
        </div>
      </div>
    </div>
  );
}
