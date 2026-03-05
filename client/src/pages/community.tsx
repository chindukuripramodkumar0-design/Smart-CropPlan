import { Users, Search, MessageSquare, Heart } from "lucide-react";

export default function Community() {
  const dummyPosts = [
    { id: 1, author: "Rajesh K.", role: "Wheat Farmer", time: "2 hours ago", content: "Just finished harvesting this season's wheat crop. Using the new optimization tool really helped me reduce my water usage by 15%. Anyone else experiencing good yields in Punjab?", likes: 24, comments: 8 },
    { id: 2, author: "Amit P.", role: "Organic Veggies", time: "5 hours ago", content: "Is anyone looking to pool resources for renting a combine harvester next week? I have about 10 acres that need clearing.", likes: 12, comments: 3 },
    { id: 3, author: "Suresh M.", role: "Rice Farmer", time: "1 day ago", content: "The new government scheme for solar water pumps is active! I applied yesterday, highly recommend checking it out on the schemes page.", likes: 45, comments: 15 },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Farmer Community</h1>
          <p className="text-muted-foreground mt-1">Share insights, ask questions, and collaborate locally.</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
          <MessageSquare className="w-5 h-5" /> New Post
        </button>
      </div>

      <div className="glass-card p-2 rounded-2xl flex items-center gap-2 mb-4">
        <Search className="w-5 h-5 text-muted-foreground ml-3" />
        <input 
          type="text" 
          placeholder="Search discussions, topics, or local farmers..." 
          className="w-full bg-transparent border-none py-3 px-2 focus:outline-none focus:ring-0 text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex flex-col gap-6">
        {dummyPosts.map(post => (
          <div key={post.id} className="glass-card p-6 md:p-8 rounded-[2rem] flex gap-4 md:gap-6">
            <div className="hidden sm:flex flex-col items-center shrink-0">
              <div className="w-14 h-14 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xl font-display uppercase">
                {post.author.charAt(0)}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                  <span className="font-bold text-lg">{post.author}</span>
                  <span className="text-sm px-2.5 py-0.5 bg-secondary/10 text-secondary rounded-full font-medium">{post.role}</span>
                </div>
                <span className="text-sm text-muted-foreground">{post.time}</span>
              </div>
              
              <p className="text-foreground/90 mt-3 text-lg leading-relaxed">{post.content}</p>
              
              <div className="flex items-center gap-6 mt-6 pt-4 border-t border-black/5">
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                  <Heart className="w-5 h-5" /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                  <MessageSquare className="w-5 h-5" /> {post.comments} Comments
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
