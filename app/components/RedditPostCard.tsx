import Image from "next/image";

interface RedditPostCardProps {
    id: number;
    subreddit: string;
    username: string;
    timeAgo: string;
    title: string;
    description: string;
    score: number;
    price: string;
}

export default function RedditPostCard({
    id,
    subreddit,
    username,
    timeAgo,
    title,
    description,
    score,
    price
}: RedditPostCardProps) {
    const textStyle = {
        color: '#444',
        fontFamily: 'Inter',
        fontSize: '12px',
        fontStyle: 'normal' as const,
        fontWeight: 400,
        lineHeight: 'normal'
    };

    const titleStyle = {
        color: '#444',
        fontFamily: 'Inter',
        fontSize: '14px',
        fontStyle: 'normal' as const,
        fontWeight: 500,
        lineHeight: 'normal'
    };

    return (
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 ease-in-out">
            {/* Top Section - User/Subreddit Info */}
            <div className="flex items-start mb-3">
                <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex-shrink-0">
                    <Image
                        src="/sub-reddit.png"
                        alt={`${subreddit} avatar`}
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="flex-1">
                    <div className="flex items-center text-xs mb-1" style={textStyle}>
                        <span className="font-semibold">{subreddit}</span>
                        <span className="mx-1 text-gray-400">•</span>
                        <span className="text-gray-500">{timeAgo}</span>
                    </div>
                    <div className="text-xs" style={textStyle}>{username}</div>
                </div>
            </div>

            {/* Title */}
            <h3 className="mb-2" style={titleStyle}>{title}</h3>

            {/* Description */}
            <p className="mb-3 leading-relaxed" style={textStyle}>
                {description}
            </p>

            {/* Engagement/Pricing/Action */}
            <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                        <button
                            className="text-gray-400 hover:text-orange-500 p-1"
                            aria-label="Upvote"
                        >
                            <Image
                                src="/up.svg"
                                alt="Upvote"
                                width={16}
                                height={14}
                                className="w-4 h-4"
                            />
                        </button>
                        <span className="text-xs font-medium" style={textStyle}>{score}</span>
                        <button
                            className="text-gray-400 hover:text-blue-500 p-1"
                            aria-label="Downvote"
                        >
                            <Image
                                src="/down.svg"
                                alt="Downvote"
                                width={16}
                                height={14}
                                className="w-4 h-4"
                            />
                        </button>
                        <svg xmlns="http://www.w3.org/2000/svg" width="2" height="2" viewBox="0 0 2 2" fill="none">
                            <circle cx="1" cy="1" r="1" fill="#444444" fillOpacity="0.78" />
                        </svg>
                    </div>
                    <button
                        className="text-gray-400 hover:text-blue-500 p-1"
                        aria-label="Comment"
                    >
                        <Image
                            src="/comment.svg"
                            alt="Comment"
                            width={15}
                            height={15}
                            className="w-4 h-4"
                        />
                    </button>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-[#FE5F03] font-semibold text-[14px] ">{price}</span>
                    <button className="btn-special text-sm w-[74px]">
                        Post
                    </button>
                </div>
            </div>
        </div>
    );
}
