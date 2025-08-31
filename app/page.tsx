import Image from "next/image";
import RedditPostCard from "./components/RedditPostCard";

// Static data for Reddit posts to prevent hydration issues
const redditPosts = [
  {
    id: 1,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 2,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 3,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 4,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 5,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 6,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 7,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 8,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  },
  {
    id: 9,
    subreddit: "r/SaaS",
    username: "fionaxu",
    timeAgo: "15 minutes ago",
    title: "Just a random title",
    description: "Just some text about Clover Labs and how it'll hit 100M ARR in a few years. and more text if the post is longer!!",
    score: 999,
    price: "CAD$5"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary p-md shadow-md">
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="mb-lg">
            <h2 className="text-xl font-semibold text-foreground">Navigation</h2>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1">
            <ul className="space-y-sm">
              <li>
                <a href="#" className="block p-sm rounded-md hover:bg-primary transition-colors text-foreground">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="block p-sm rounded-md hover:bg-primary transition-colors text-foreground">
                  Projects
                </a>
              </li>
              <li>
                <a href="#" className="block p-sm rounded-md hover:bg-primary transition-colors text-foreground">
                  Tasks
                </a>
              </li>
              <li>
                <a href="#" className="block p-sm rounded-md hover:bg-primary transition-colors text-foreground">
                  Settings
                </a>
              </li>
            </ul>
          </nav>

          {/* Sidebar Footer */}
          <div className="pt-md border-t border-gray-200">
            <p className="text-sm text-gray-600">© 2024 Your App</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-secondary py-7 pr-7 h-screen">
        {/* Main Header */}
        <div className="flex flex-col bg-primary rounded-lg shadow-sm h-full overflow-y-auto scrollbar-hide">

          <header className="bg-white px-[46px] pt-[47px] pb-0  border-gray-200 rounded-t-lg gap-4">
            <div className="max-w-6xl mx-auto gap-2">
              <h1 className="text-xl font-[400] text-foreground mb-3">Marketplace</h1>
              <p className="text-3xl font-[500] text-foreground mb-2 mt-4">👋🏻 Good morning, Fiona</p>
              <p className="text-gray-600 font-[400]">Find companies looking to publish posts and comments on reddit</p>
            </div>
          </header>


          {/* Main Content Area */}
          <div className="p-lg rounded-b-lg">
            <div className="max-w-6xl mx-auto">
              {/* Topic Tabs */}
              <div className="bg-white px-[46px] ">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center space-x-md overflow-x-auto mb-5 gap-[60px] justify-center">
                    <button className="btn-special whitespace-nowrap">
                      Featured
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 1
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 2
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 3
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 4
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 5
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 6
                    </button>
                    <button className="px-md py-sm text-gray-600 hover:text-foreground whitespace-nowrap">
                      Topic 7
                    </button>
                    <div className="flex space-x-xs ml-sm">
                      <button className="p-xs text-gray-400 hover:text-foreground">
                        &lt;
                      </button>
                      <button className="p-xs text-gray-400 hover:text-foreground">
                        &gt;
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {/* Grid of Reddit Post Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {redditPosts.map((post) => (
                  <RedditPostCard
                    key={post.id}
                    id={post.id}
                    subreddit={post.subreddit}
                    username={post.username}
                    timeAgo={post.timeAgo}
                    title={post.title}
                    description={post.description}
                    score={post.score}
                    price={post.price}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
