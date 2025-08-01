import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import CommentSection from '../components/CommentSection';
import bgVideo from '../assets/BG1.mp4';

const CommunityPage = () => {
    const { isAuthenticated, token } = useAuth();
    const [posts, setPosts] = useState([]);
    const [newPostText, setNewPostText] = useState('');
    const [newPostImage, setNewPostImage] = useState(null);
    const fileInputRef = useRef(null);

    const fetchPosts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/posts');
            if (response.ok) {
                const data = await response.json();
                setPosts(data);
            }
        } catch (error) {
            console.error('Failed to fetch posts:', error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handlePostSubmit = async (e) => {
        e.preventDefault();
        if (!newPostText.trim()) return;

        const formData = new FormData();
        formData.append('text', newPostText);
        if (newPostImage) {
            formData.append('image', newPostImage);
        }

        try {
            const response = await fetch('http://localhost:5000/api/posts', {
                method: 'POST',
                headers: { 'x-auth-token': token },
                body: formData,
            });

            if (response.ok) {
                setNewPostText('');
                setNewPostImage(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
                fetchPosts();
            } else {
                alert('Failed to create post.');
            }
        } catch (error) {
            console.error('Error creating post:', error);
        }
    };

    const styles = {
        pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
        videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
        overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
        content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '800px', margin: '80px auto 0 auto' },
        glassCard: { backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(12px)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '1.5rem', marginBottom: '2rem' },
        textarea: { width: '100%', minHeight: '80px', padding: '0.8rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', resize: 'vertical' },
        button: { padding: '0.7rem 1.5rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem' },
        fileInput: { marginTop: '1rem' },
        postHeader: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' },
        authorName: { fontWeight: 'bold' },
        postDate: { color: '#adb5bd', fontSize: '0.9rem' },
        postText: { color: '#f8f9fa', lineHeight: '1.6' },
        postImage: { width: '100%', borderRadius: '10px', marginTop: '1rem' },
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.overlay}></div>
            <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
            <div style={styles.content}>
                <h1 style={{textAlign: 'center'}}>Community Feed</h1>
                {isAuthenticated ? (
                    <div style={styles.glassCard}>
                        <form onSubmit={handlePostSubmit}>
                            <textarea
                                style={styles.textarea}
                                placeholder="Share your eco-friendly activity..."
                                value={newPostText}
                                onChange={(e) => setNewPostText(e.target.value)}
                            />
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                style={styles.fileInput}
                                onChange={(e) => setNewPostImage(e.target.files[0])}
                            />
                            <button type="submit" style={styles.button}>Post</button>
                        </form>
                    </div>
                ) : (
                    <p style={{textAlign: 'center'}}>Please <NavLink to="/login">log in</NavLink> to create a post.</p>
                )}

                <div>
                    {posts.map(post => (
                        <div key={post._id} style={styles.glassCard}>
                            <div style={styles.postHeader}>
                                <span style={styles.authorName}>{post.user?.fullName || 'User'}</span>
                                <span style={styles.postDate}>{new Date(post.date).toLocaleString()}</span>
                            </div>
                            <p style={styles.postText}>{post.text}</p>
                            {post.imageUrl && (
                                <img src={post.imageUrl} alt="Post content" style={styles.postImage} />
                            )}
                            <CommentSection post={post} onCommentPosted={fetchPosts} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
export default CommunityPage;