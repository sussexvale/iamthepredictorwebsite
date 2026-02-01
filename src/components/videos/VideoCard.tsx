"use client";

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeUrl: string;
  date: string;
}

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  const formattedDate = new Date(video.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <a
      href={video.youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <article className="card-glow overflow-hidden h-full flex flex-col cursor-pointer group">
        {/* Thumbnail */}
        <div className="relative w-full aspect-video bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center overflow-hidden">
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
            <div className="w-16 h-16 rounded-full bg-primary-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-glow">
              <svg
                className="w-8 h-8 text-background ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* YouTube icon */}
          <svg
            className="w-16 h-16 text-red-500/50"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <time className="text-primary-accent text-sm font-medium">{formattedDate}</time>

          <h3 className="text-lg font-semibold text-text-primary mt-2 mb-3 group-hover:text-primary-accent transition-colors line-clamp-2">
            {video.title}
          </h3>

          <p className="text-text-secondary text-sm flex-grow line-clamp-2">
            {video.description}
          </p>

          <div className="mt-4 flex items-center text-primary-accent text-sm font-medium">
            Watch on YouTube
            <svg
              className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
        </div>
      </article>
    </a>
  );
}
