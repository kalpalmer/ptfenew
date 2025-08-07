import React from "react";

export default function SectionDisplay() {
  return (
    <section>
      <div className="w-full h-64 md:h-[400px]">
        <img 
          src="/illustration/image-card-1.jpeg" 
          alt="Tampilan Properti Penawaran"
          className="w-full h-64 md:h-full object-cover rounded-md" 
        />
      </div>
    </section>
  );
}