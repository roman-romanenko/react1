import  './styles/index.scss';
import Title from "./components/Title";
import Footer from "./components/Footer";
import BlogPosts from  "./components/BlogPosts";
import type {BlogPostsType} from "./components/BlogPosts/types.ts";
import {useEffect, useState} from "react";

const prepareHash = (hash: string): string => hash.replace("#", "")

function App() {
    const [
        selectedTag,
        setSelectedTag
    ] = useState(prepareHash(window.location.hash));

    useEffect(() => {
        window.onhashchange = () =>
            setSelectedTag(prepareHash(window.location.hash));
    }, []);

    const blogPosts: BlogPostsType = [
        {
            authorName: "Anna",
            title: "Morning Motivation",
            subTitle: "Start your day right",
            content: "A short walk in the morning can change your entire day.",
            date: "01.01.2026",
            picture: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
            likes: 34,
            tags: ["morning", "motivation"]
        },
        {
            authorName: "Ben",
            title: "Coding Tips",
            subTitle: "Clean code matters",
            content: "Readable code is more important than clever code.",
            date: "02.01.2026",
            picture: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
            likes: 87,
            tags: ["coding", "typescript"]
        },
        {
            authorName: "Clara",
            title: "Travel Diary",
            subTitle: "Mountains & freedom",
            content: "Traveling through the Alps was a breathtaking experience.",
            date: "03.01.2026",
            picture: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
            likes: 120,
            tags: ["travel", "nature"]
        },
        {
            authorName: "David",
            title: "Work-Life Balance",
            subTitle: "Why rest is productive",
            content: "Taking breaks helps your brain stay creative and focused.",
            date: "04.01.2026",
            picture: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            likes: 56,
            tags: ["life", "health"]
        },
        {
            authorName: "Emma",
            title: "Photography Basics",
            subTitle: "Light is everything",
            content: "Understanding light is the key to great photos.",
            date: "05.01.2026",
            picture: "https://images.unsplash.com/photo-1499084732479-de2c02d45fc4",
            likes: 210,
            tags: ["photo", "camera"]
        },
        {
            authorName: "Felix",
            title: "Frontend Trends",
            subTitle: "Modern web",
            content: "Modern frameworks focus more on performance and DX.",
            date: "06.01.2026",
            picture: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
            likes: 73,
            tags: ["frontend", "web"]
        },
        {
            authorName: "Greta",
            title: "Healthy Eating",
            subTitle: "Small changes matter",
            content: "Drinking enough water already improves your energy level.",
            date: "07.01.2026",
            picture: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
            likes: 44,
            tags: ["health", "food"]
        },
        {
            authorName: "Henry",
            title: "Sunset Thoughts",
            subTitle: "Evening reflections",
            content: "The calm of the sunset helps clear the mind.",
            date: "08.01.2026",
            picture: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
            likes: 98,
            tags: ["sunset", "evening"]
        },
        {
            authorName: "Isabel",
            title: "UI Design",
            subTitle: "Less is more",
            content: "Good UI feels invisible to the user.",
            date: "09.01.2026",
            picture: "https://images.unsplash.com/photo-1545235617-9465d2a55698",
            likes: 132,
            tags: ["ui", "design"]
        },
        {
            authorName: "Jonas",
            title: "Debugging Nightmares",
            subTitle: "Lessons learned",
            content: "Most bugs come from small assumptions.",
            date: "10.01.2026",
            picture: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2",
            likes: 65,
            tags: ["debugging", "coding"]
        },
        {
            authorName: "Klara",
            title: "Minimalism",
            subTitle: "Living with less",
            content: "Owning fewer things brings more clarity.",
            date: "11.01.2026",
            picture: "https://images.unsplash.com/photo-1493666438817-866a91353ca9",
            likes: 142,
            tags: ["lifestyle", "minimal"]
        },
        {
            authorName: "Leo",
            title: "Teamwork",
            subTitle: "Working together",
            content: "Great products are built by great teams.",
            date: "12.01.2026",
            picture: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
            likes: 39,
            tags: ["team", "work"]
        },
        {
            authorName: "Mia",
            title: "Creative Blocks",
            subTitle: "How to overcome them",
            content: "Sometimes stepping away is the best solution.",
            date: "13.01.2026",
            picture: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
            likes: 77,
            tags: ["creativity", "mindset"]
        },
        {
            authorName: "Noah",
            title: "Learning Fast",
            subTitle: "Consistency wins",
            content: "Learning a little every day beats cramming.",
            date: "14.01.2026",
            picture: "https://images.unsplash.com/photo-1498079022511-d15614cb1c02",
            likes: 91,
            tags: ["learning", "growth"]
        },
        {
            authorName: "Olivia",
            title: "Nature Walks",
            subTitle: "Reset your mind",
            content: "Spending time in nature reduces stress instantly.",
            date: "15.01.2026",
            picture: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
            likes: 188,
            tags: ["nature", "relax"]
        },
        {
            authorName: "Paul",
            title: "Backend Logic",
            subTitle: "Think before you code",
            content: "Good architecture saves time later.",
            date: "16.01.2026",
            picture: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
            likes: 52,
            tags: ["backend", "architecture"]
        },
        {
            authorName: "Quinn",
            title: "Daily Routine",
            subTitle: "Build good habits",
            content: "Routines create stability and focus.",
            date: "17.01.2026",
            picture: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
            likes: 61,
            tags: ["habits", "daily"]
        },
        {
            authorName: "Rita",
            title: "Photography Walk",
            subTitle: "Finding details",
            content: "Small details often tell the best stories.",
            date: "18.01.2026",
            picture: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d",
            likes: 109,
            tags: ["photo", "street"]
        },
        {
            authorName: "Sam",
            title: "Focus Mode",
            subTitle: "Deep work",
            content: "Turning off notifications boosts productivity.",
            date: "19.01.2026",
            picture: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            likes: 84,
            tags: ["productivity", "focus"]
        },
        {
            authorName: "Tina",
            title: "End of Day",
            subTitle: "Time to unwind",
            content: "Reflecting on the day helps you grow.",
            date: "20.01.2026",
            picture: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
            likes: 97,
            tags: ["evening", "reflection"]
        }
    ].filter((post) => selectedTag
        ? post.tags.includes(selectedTag.replace("#", ""))
        : true)

  return (
    <>
        <Title title={"Blog Posts Page"} subTitle={"Posts from ..."} />
        <BlogPosts blogPosts={blogPosts} />
        <Footer />
    </>
  )
}

export default App
