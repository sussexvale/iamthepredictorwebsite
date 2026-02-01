import ScrollAnimation from "@/components/ScrollAnimation";
import VideoCard from "@/components/videos/VideoCard";

export const metadata = {
  title: "Videos | I Am The Predictor",
  description: "Watch sports analysis videos, prediction breakdowns, and betting insights from I Am The Predictor.",
};

const videos = [
  {
    id: "1",
    title: "NFL Week 18: Complete Breakdown & Picks",
    description: "Diving deep into every game of the final week of the NFL regular season with data-driven predictions.",
    thumbnail: "/video-thumbnails/nfl-week-18.jpg",
    youtubeUrl: "https://youtube.com/watch?v=example1",
    date: "2024-01-05",
  },
  {
    id: "2",
    title: "NBA Analytics 101: Metrics That Matter",
    description: "Understanding the key advanced metrics that drive successful NBA predictions.",
    thumbnail: "/video-thumbnails/nba-analytics.jpg",
    youtubeUrl: "https://youtube.com/watch?v=example2",
    date: "2024-01-02",
  },
  {
    id: "3",
    title: "How I Hit 85% Win Rate in December",
    description: "Breaking down the methodology and specific picks that led to an incredible month.",
    thumbnail: "/video-thumbnails/december-recap.jpg",
    youtubeUrl: "https://youtube.com/watch?v=example3",
    date: "2023-12-31",
  },
  {
    id: "4",
    title: "Live Betting Strategy Deep Dive",
    description: "How to find value in live markets using real-time data and analytics.",
    thumbnail: "/video-thumbnails/live-betting.jpg",
    youtubeUrl: "https://youtube.com/watch?v=example4",
    date: "2023-12-28",
  },
  {
    id: "5",
    title: "College Football Playoff Preview",
    description: "Analyzing the semifinal matchups with advanced statistics and model projections.",
    thumbnail: "/video-thumbnails/cfp-preview.jpg",
    youtubeUrl: "https://youtube.com/watch?v=example5",
    date: "2023-12-25",
  },
  {
    id: "6",
    title: "Building Your Sports Betting Bankroll",
    description: "Smart bankroll management strategies for long-term success in sports betting.",
    thumbnail: "/video-thumbnails/bankroll.jpg",
    youtubeUrl: "https://youtube.com/watch?v=example6",
    date: "2023-12-20",
  },
];

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Videos</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-6">
              Watch in-depth analysis, prediction breakdowns, and educational content on my YouTube channel.
            </p>
            <a
              href="https://youtube.com/@iamthepredictor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-glow"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Subscribe on YouTube
            </a>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <ScrollAnimation key={video.id} delay={index * 0.1}>
              <VideoCard video={video} />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  );
}
