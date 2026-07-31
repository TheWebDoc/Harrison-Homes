import project1 from "@assets/481351218_643291934912144_8182744500303059157_n_1785191846458.jpg";
import project2 from "@assets/481765512_643291904912147_1350621947386288924_n_1785191857394.jpg";
import project3 from "@assets/481334575_643292251578779_5615997798119929784_n_1785191874374.jpg";
import project4 from "@assets/481453888_643292254912112_2605663316749252239_n_1785191882616.jpg";
import project5 from "@assets/481249040_643291868245484_1348875653187746644_n_1785191891865.jpg";
import project6 from "@assets/482301946_643291998245471_5860107437206902459_n_1785191900611.jpg";
import project7 from "@assets/unnamed_(40)_1785194000856.webp";
import tealWallImg from "@assets/unnamed_(56)_1785528849464.webp";
import whiteKitchenImg from "@assets/481190320_633813999193271_2834680770124126546_n_1785529002069.jpg";

export function Gallery() {
  const images = [
    project1,
    project2,
    project3,
    tealWallImg,
    project4,
    project5,
    project6,
    whiteKitchenImg,
    project7,
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-4">Our Portfolio</h2>
            <p className="text-lg text-muted-foreground">
              A curated selection of our recent transformations. We take pride in delivering immaculate spaces.
            </p>
          </div>
          <div className="shrink-0">
            <a href="sms:7802635501" className="inline-flex items-center gap-2 border-b-2 border-primary pb-1 font-bold uppercase tracking-widest text-sm hover:text-gray-600 hover:border-gray-600 transition-colors">
              Text Us About Your Project
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <div key={i} className={`relative overflow-hidden group ${i === 0 || i === 3 ? 'md:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-square'}`}>
              <img 
                src={src} 
                alt={`LJH Contracting Project ${i + 1}`} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
