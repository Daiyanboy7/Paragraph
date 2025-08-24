
"use client";

import { useState, useEffect } from 'react';
import { GlassBox } from '@/components/glass-box';

const initialText = `A Day Labourer
The life of a day labourer is full of hard work, honesty, and sacrifice. A day labourer is also an important part of our country because he builds roads, carries bricks, and does all kinds of heavy work for society. Without his labour, our daily life would stop. He wakes up early in the morning, long before sunrise, and goes out in search of work with his tools on his shoulder. He works under the burning sun in summer, in the cold winter morning, and even in heavy rain. He digs soil, carries heavy loads, pulls rickshaws, or works at construction sites. His hands become rough, his body becomes weak and tired, but he never loses patience. After a whole day of sweat and struggle, he finally earns a small amount of money with hope and joy. His heart fills with happiness when he can buy food for his family. Yet his life is not free from sorrow. If he cannot find work, or if he falls sick, he and his family suffer from hunger. Sometimes, he does not even get fair wages for his hard labour. Even though he works so hard for all, he often cannot afford proper food, clothes, or education for his children. Many day labourers live in poverty, yet they continue their endless struggle for survival. The life of a day labourer is truly a story of courage, dedication, and silent contribution. We must respect, support, and honour our day labourers—they are also the true heroes of our land.

Mobile Phone
The mobile phone is one of the greatest inventions of modern science. It is often called a magical device because it has completely changed the way we live, learn, and communicate. A mobile phone helps us talk to anyone within seconds, no matter how far they are. Truly, it is a wonder of technology. Today, mobile phones are used almost everywhere—by students, teachers, businessmen, doctors, farmers, and common people. Students use mobile phones to learn lessons, search for information, and attend online classes. Teachers also use them to communicate with students, share study materials, and guide them outside the classroom. Businessmen use mobile phones to contact clients, manage transactions, and advertise products through social media. Doctors give advice, check reports, and stay in touch with patients through mobile apps. Farmers can also know about weather forecasts and crop techniques by using a mobile phone. The mobile phone has also made communication faster and easier. Through calls, messages, social media, and video chats, we can instantly connect with people anywhere in the world. Moreover, it is a great source of entertainment—we can play games, watch movies, listen to music, take photos, and record videos. However, too much use of mobile phones can be harmful to our health, especially to the eyes and brain. Children should avoid wasting time on games or social media. So, we must use it wisely. In short, the mobile phone is a blessing of modern science. It saves time, reduces effort, and makes life smarter, easier, and more enjoyable.

A Book Fair
A book fair is a festival of knowledge, imagination, and creativity that inspires people of all ages. It creates a deep impact on society by spreading the love of reading and encouraging the habit of learning. People from all walks of life—students, teachers, children, and even elders—visit the fair with joy and excitement. The cheerful crowd, colorful decorations, and the fragrance of new books create a magical atmosphere that every book lover enjoys. A wide variety of books are available at a book fair, including novels, storybooks, poems, comics, science books, history, religion, and children’s books. There are also dictionaries, biographies, travel guides, and motivational books that attract readers of different tastes. Besides book stalls, there are other interesting corners like food stalls, art and craft shops, toy stalls, and traditional handmade item stores that add to the festive mood. The fair becomes most crowded in the evening and on holidays, especially on weekends. Families, friends, and students roam from stall to stall, buying their favorite books and enjoying the lively environment. Many exciting programmes are arranged, such as book launching events, poetry recitations, cultural shows, storytelling sessions, and discussions with famous writers. These programmes not only entertain visitors but also develop a love for literature and creativity. A book fair reminds us of the power of knowledge and the beauty of literature. A good book is like a true friend—it teaches, guides, and motivates a person throughout life. Truly, a book fair is not just an event; it is a celebration of wisdom, imagination, and the endless journey of learning.

Your Visit to a Book Fair
Last week, I had the wonderful opportunity to visit a book fair, which felt like a festival of knowledge, imagination, and creativity. It created a deep impact on me by spreading the love of reading and encouraging the habit of learning. People from all walks of life—students, teachers, children, and even elders—were visiting the fair with joy and excitement. The cheerful crowd, colorful decorations, and the fragrance of new books made the atmosphere magical. I saw a wide variety of books in the fair, including novels, storybooks, poems, comics, science books, history, religion, and children’s books. There were also dictionaries, biographies, travel guides, and motivational books that attracted readers of different tastes. Besides the book stalls, I also enjoyed looking at food stalls, art and craft shops, toy stalls, and traditional handmade item stores that added to the festive mood. The fair became most crowded in the evening and on the weekend when I went. Families, friends, and students were roaming from stall to stall, buying their favorite books and enjoying the lively environment. I attended a poetry recitation and saw a new book launching event. Listening to writers and poets was an unforgettable experience for me. The visit reminded me of the power of knowledge and the beauty of literature. I bought a few books that I truly cherish. Truly, visiting a book fair is not just an outing; it is a celebration of wisdom, imagination, and the endless joy of learning.

Computer
The computer is one of the greatest inventions of modern science. It is often called a magical machine because it has completely changed the way we live, learn, and work. A computer can store, process, and present information within seconds, which once took hours or even days. Truly, it is a wonder of technology. Today, computers are used everywhere—in schools, colleges, offices, banks, hospitals, shops, railways, airports, and even in our homes. Students use computers to learn lessons, prepare homework, practice typing, and gather unlimited knowledge from the internet. Teachers prepare presentations, collect materials, and make their classes more attractive with the help of computers. In offices, computers are used for writing reports, sending emails, storing data, and managing files. Doctors use them to diagnose diseases, keep patient records, and even perform complex surgeries with accuracy. Engineers and architects use computers for designing, drawing maps, and planning large projects. The computer has also made communication faster and easier. Through emails, social media, and video calls, we can connect instantly with people from any corner of the world. Moreover, it is a great source of entertainment—we can play games, watch movies, listen to music, and even paint or write stories on a computer. However, too much use of computers can be harmful to our health, especially to the eyes and brain. Children should avoid spending long hours on games or social media. So, we must use it wisely. In short, the computer is a blessing of modern science. It saves time, reduces effort, and makes life smarter, easier, and more enjoyable.

Life of a Farmer
The life of a farmer is full of hard work, honesty, and sacrifice. A farmer is rightly called the backbone of our country because he grows food for the entire nation. Without his labour, we would not survive. He wakes up early in the morning, long before sunrise, and goes to his field with a plough, tractor, or sometimes only simple tools. He works under the burning sun in summer, in the cold winter morning, and even in heavy rain. He ploughs the land, sows seeds with care, waters the crops, and protects them from insects, birds, and animals. His hands become rough, and his body becomes tired, but he never loses patience. After months of sweat and struggle, he finally harvests the crops with joy and hope. His heart fills with happiness when he sees the golden paddy fields waving in the wind. Yet his life is not free from sorrow. If the weather is bad, or if floods, cyclones, or droughts destroy his crops, he faces huge losses. Sometimes, middlemen cheat him, and he does not get a fair price for his hard work. Even though he produces food for all, he often cannot afford proper food, clothes, or education for his own children. Many farmers live in poverty, yet they continue their noble duty for the nation. The life of a farmer is truly a story of courage, dedication, and silent contribution. We must respect, support, and honour our farmers—they are the true heroes of our land.`;

const Marquee = () => {
    const words = ["Creativity", "Imagination", "Knowledge", "Wisdom", "Storytelling", "Literature", "Inspiration", "Prose", "Poetry"];
    const items = [...words, ...words, ...words]; // Duplicate for seamless looping

    return (
      <div className="relative flex overflow-x-hidden group my-8">
        <div className="flex animate-scroll group-hover:paused whitespace-nowrap">
            {items.map((word, i) => (
                <span key={i} className="mx-4 text-2xl font-semibold text-primary/80 transition-all duration-300 hover:text-primary hover:scale-110 cursor-pointer">
                    {word}
                </span>
            ))}
        </div>
      </div>
    );
};

export default function Home() {
  const [paragraphs, setParagraphs] = useState<string[]>([]);

  useEffect(() => {
    const paragraphsFromText = initialText.split('\n\n').filter(p => p.trim() !== '');
    setParagraphs(paragraphsFromText);
  }, []);

  return (
    <main 
      className="min-h-screen w-full p-4 sm:p-8 md:p-12"
      style={{
        background: 'radial-gradient(circle at 100% 0%, hsl(var(--primary) / 0.2), transparent 35%), radial-gradient(circle at 0% 100%, hsl(240 100% 60% / 0.2), transparent 35%), hsl(var(--background))',
      }}
    >
      <header className="text-center mb-12">
        <h1 className="text-5xl sm:text-7xl font-bold font-headline text-foreground tracking-tighter">
          Paragraphs
        </h1>
        <p className="text-muted-foreground mt-4 text-md sm:text-lg max-w-2xl mx-auto">
          A dynamic and aesthetic space for creative expression.
        </p>
      </header>
      
      <Marquee />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paragraphs.map((paragraph, i) => {
            const title = paragraph.substring(0, paragraph.indexOf('\n'));
            const content = paragraph.substring(paragraph.indexOf('\n') + 1).replace(/\n/g, ' ');
            return (
              <GlassBox 
                key={i} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <h2 className="text-2xl font-bold font-headline mb-4 text-primary">{title}</h2>
                <p>{content}</p>
              </GlassBox>
            );
          })
        }
      </div>
    </main>
  );
}
