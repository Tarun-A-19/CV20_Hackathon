import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const CommentSection = ({ post, onCommentPosted }) => {
    const { isAuthenticated, token } = useAuth();
    const [commentText, setCommentText] = useState('');

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            const response = await fetch(`http://localhost:5000/api/posts/comment/${post._id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token,
                },
                body: JSON.stringify({ text: commentText }),
            });

            if (response.ok) {
                setCommentText('');
                onCommentPosted();
            } else {
                alert('Failed to post comment.');
            }
        } catch (error) {
            console.error('Error posting comment:', error);
        }
    };

    const styles = {
        commentSection: { marginTop: '1.5rem', borderTop: '1px solid #444', paddingTop: '1rem' },
        comment: { marginBottom: '1rem', paddingLeft: '1rem', borderLeft: '2px solid #444' },
        commentAuthor: { fontWeight: 'bold', color: '#61dafb' },
        commentText: { margin: '0.25rem 0 0 0' },
        commentForm: { display: 'flex', gap: '1rem', marginTop: '1rem' },
        commentInput: { flexGrow: 1, padding: '0.7rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white' },
        commentButton: { padding: '0.7rem 1rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' },
    };

    return (
        <div style={styles.commentSection}>
            <h4>Comments ({post.comments.length})</h4>
            {isAuthenticated && (
                <form onSubmit={handleCommentSubmit} style={styles.commentForm}>
                    <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        style={styles.commentInput}
                    />
                    <button type="submit" style={styles.commentButton}>Post</button>
                </form>
            )}
            <div style={{ marginTop: '1.5rem' }}>
                {post.comments.length > 0 ? post.comments.map(comment => (
                    <div key={comment._id} style={styles.comment}>
                        <p style={styles.commentAuthor}>{comment.fullName}</p>
                        <p style={styles.commentText}>{comment.text}</p>
                    </div>
                )) : <p>No comments yet. Be the first to comment!</p>}
            </div>
        </div>
    );
};
export default CommentSection;