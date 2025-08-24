"use client";

const motivationalTexts = [
  "Believe you can and you're halfway there.",
  "The only way to do great work is to love what you do.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "It does not matter how slowly you go as long as you do not stop.",
  "Your limitation is only your imagination.",
];

export function ScrollingText() {
  return (
    <div className="relative w-full overflow-hidden bg-primary/10 py-2">
      <div className="flex animate-scroll-left">
        <div className="flex w-max items-center space-x-8">
            {motivationalTexts.map((text, i) => (
                <p key={i} className="whitespace-nowrap text-lg font-semibold text-primary">
                    {text}
                </p>
            ))}
             {/* Duplicate for seamless scroll */}
            {motivationalTexts.map((text, i) => (
                <p key={`dup-${i}`} className="whitespace-nowrap text-lg font-semibold text-primary">
                    {text}
                </p>
            ))}
        </div>
      </div>
    </div>
  );
}
