import Image from 'next/image';

export default function BuildAmazingTeams() {
  return (
    <div className="bg-amber-50 rounded-lg" >
    <section className="relative w-full h-50 max-w-275  md:h-65.75 overflow-hidden rounded-lg">
      
      {/* Background Image */}
      <Image
        src="/images/InfoCard.png" 
        alt="Background"
        fill
        className="object-contain z-0" 
      />

    </section>
    </div>
  );
}
