import { useState, useEffect } from 'react';
import api from '../../api/axios';

const IssueList = () => {
    const [issues, setIssues] = useState([]);
    const [newIssue, setNewIssue] = useState({ bookId: '', memberId: '' });

    useEffect(() => {
        fetchIssues();
    }, []);

    const fetchIssues = async () => {
        try {
            const response = await api.get('/issues');
            setIssues(response.data);
        } catch (error) {
            console.error("Error fetching issues", error);
        }
    };

    const handleChange = (e) => {
        setNewIssue({ ...newIssue, [e.target.name]: e.target.value });
    };

    const handleIssue = async (e) => {
        e.preventDefault();
        try {
            await api.post('/issues', newIssue);
            alert("Book issued successfully!");
            setNewIssue({ bookId: '', memberId: '' });
            fetchIssues(); // Refresh list
        } catch (error) {
            alert("Error issuing book. Check ID or availability. Error: " + error.message);
            console.error("Error issuing book", error);
        }
    };

    const handleReturn = async (bookId, memberId) => {
        try {
            // Use the generic return endpoint
            await api.put('/issues/return', { bookId, memberId });
            fetchIssues();
        } catch (error) {
            console.error("Error returning book", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this issue record?")) {
            try {
                await api.delete(`/issues/${id}`);
                fetchIssues();
            } catch (error) {
                console.error("Error deleting issue", error);
            }
        }
    };

    return (
        <div>
            <h2>Issue Management</h2>
            <div className="card">
                <h3>Issue a Book</h3>
                <form onSubmit={handleIssue}>
                    <input name="bookId" placeholder="Book ID" value={newIssue.bookId} onChange={handleChange} required />
                    <input name="memberId" placeholder="Member ID" value={newIssue.memberId} onChange={handleChange} required />
                    <button type="submit">Issue Book</button>
                </form>
            </div>

            <h3>Transaction History</h3>
            <table>
                <thead>
                    <tr>
                        <th>Issue ID</th>
                        <th>Book</th>
                        <th>Member</th>
                        <th>Issue Date</th>
                        <th>Return Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {issues.map(issue => (
                        <tr key={issue.id}>
                            <td>{issue.id}</td>
                            <td>{issue.bookTitle} (ID: {issue.bookId})</td>
                            <td>{issue.memberName} (ID: {issue.memberId})</td>
                            <td>{issue.issueDate}</td>
                            <td>{issue.returnDate || '-'}</td>
                            <td>
                                <span style={{
                                    color: issue.status === 'ISSUED' ? 'orange' : 'green',
                                    fontWeight: 'bold'
                                }}>
                                    {issue.status}
                                </span>
                            </td>
                            <td>
                                {issue.status === 'ISSUED' && (
                                    <button onClick={() => handleReturn(issue.bookId, issue.memberId)} style={{ marginRight: '5px' }}>
                                        Return
                                    </button>
                                )}
                                <button onClick={() => handleDelete(issue.id)} style={{ backgroundColor: '#e74c3c' }}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default IssueList;
