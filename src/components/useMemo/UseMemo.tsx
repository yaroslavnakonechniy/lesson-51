import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useIdleTimer } from 'react-idle-timer'
import { useEffect, useMemo, useState, useCallback } from "react"
import type { PostData } from "../../types/posts.type";
import { PostList } from "./PostList";
import { toast } from "react-toastify";

const API_URL = 'https://jsonplaceholder.typicode.com';

export const UseMemo = () => {
    const [posts, setPosts] = useState<PostData[]>([]);
    const [searchId, setSearchId] = useState("");
    const navigate = useNavigate();

    const onIdle = () => {
        navigate('/')
        toast.error("Sorry, You were inactive");
    }

    useIdleTimer({
        onIdle,
        timeout: 1000 * 30, 
        debounce: 500
    })

    useEffect(() => {
        const fetchData = async() => {
            try {
                const response = await axios.get<PostData[]>(`${API_URL}/posts`);
                setPosts(response.data);
                
                toast.success("Posts Loaded successfully!");
            } catch (error) {
                toast.error("Failed to load posts");
                return new Error ("Failed to load posts");
                
            }
        }

        fetchData();

    }, []);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        if (Number(value) <= 10) {
            setSearchId(value);
        } else {
            toast.warning("User ID cannot be greater than 10");
        }

    }, []);

    const filteredPosts = useMemo(()=> {
        return posts.filter((post) => {
            return post.userId === Number(searchId);
        })
    }, [posts, searchId]);

    useEffect(() => {
        if (searchId) {
            toast.success("Posts filtered successfully!");
        }

    }, [filteredPosts, searchId]);

    return(
        <>
            <PostList searchId={searchId} onSearchChange={handleChange} posts={filteredPosts}/>
        </>
    )
}
