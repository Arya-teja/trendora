import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function InformationDetail() {
  return (
    <Accordion type="single" collapsible className="w-full flex flex-col gap-4">
      <AccordionItem value="item-1">
        <AccordionTrigger className="  py-4 px-4 w-full font-serif text-lg text-left">
          Deskripsi Produk
        </AccordionTrigger>
        <AccordionContent className="p-4 bg-white    rounded-lg mt-2 shadow-md">
          <p>
            Produk ini adalah sebuah gadget inovatif yang dirancang untuk
            memudahkan kehidupan sehari-hari Anda. Dengan teknologi canggih dan
            desain yang ergonomis, gadget ini menawarkan berbagai fitur yang
            dapat meningkatkan produktivitas dan kenyamanan Anda. Cocok untuk
            digunakan di rumah, kantor, atau saat bepergian.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="  py-4 px-4 w-full font-serif text-lg text-left">
          Spesifikasi Teknis
        </AccordionTrigger>
        <AccordionContent className="p-4 bg-white rounded-lg mt-2 shadow-md">
          <ul className="list-disc pl-5 space-y-1">
            <li>Prosesor: Octa-core 2.0 GHz</li>
            <li>RAM: 8 GB</li>
            <li>Penyimpanan: 128 GB</li>
            <li>Layar: 6.5 inci AMOLED</li>
            <li>Kamera: 48 MP + 12 MP</li>
            <li>Baterai: 4000 mAh</li>
          </ul>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className=" py-4 px-4 w-full font-serif text-lg text-left">
          Ulasan Pelanggan
        </AccordionTrigger>
        <AccordionContent className="p-4 bg-white rounded-lg mt-2 shadow-md">
          <div className="space-y-4">
            <div>
              <p className="font-semibold">John Doe</p>
              <p className="text-sm text-gray-600">
                "Gadget ini benar-benar mengubah cara saya bekerja. Sangat cepat
                dan mudah digunakan!"
              </p>
            </div>
            <div>
              <p className="font-semibold">Jane Smith</p>
              <p className="text-sm text-gray-600">
                "Desainnya sangat elegan dan fitur-fiturnya sangat membantu
                dalam kehidupan sehari-hari."
              </p>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
