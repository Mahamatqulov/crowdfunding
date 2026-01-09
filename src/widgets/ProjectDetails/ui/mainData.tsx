import Image from "next/image";

export const MainData = () => {
  return (
    <div className="container max-w-7xl mx-auto py-12 px-4">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 drop-shadow-md">
          THE TRANSFORMERS Compendium Set
        </h1>
        <p className="text-lg md:text-xl text-primary/80 max-w-3xl leading-relaxed">
          The original THE TRANSFORMERS US and UK comic book series together in
          two distinctive hardcover collection sets.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 xl:gap-12">
        <div className="relative col-span-2 overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-shadow">
          <Image
            src="/just_music.jpg"
            alt="Project details"
            width={810}
            height={440}
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="bg-white rounded-xl shadow-xl p-8 border-2 border-primary/10">
          <div className="space-y-8">
            {/* Funding Progress */}
            <div className="pb-6 border-b border-primary/20">
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-3xl font-bold text-secondary">$6,048</h3>
                <span className="text-primary/70">of $10,000 goal</span>
              </div>
              <div className="w-full bg-primary/10 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-secondary h-full rounded-full transition-all duration-500"
                  style={{ width: `${(6048 / 10000) * 100}%` }}
                />
              </div>
            </div>

            {/* Stats Container */}
            <div className="grid grid-cols-1 gap-2">
              <div className="text-center p-3 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-primary">7,007</div>
                <div className="text-sm text-primary/70 mt-1">backers</div>
              </div>
              <div className="text-center p-3 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-primary">14</div>
                <div className="text-sm text-primary/70 mt-1">days to go</div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full py-4 bg-secondary text-white rounded-xl font-bold hover:bg-secondary/90 transition-all">
              Support This Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
