import { useState, useEffect } from 'react';
import api from '../../api/axios';

const MemberList = () => {
    const [members, setMembers] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [editMode, setEditMode] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const response = await api.get('/members');
            setMembers(response.data);
        } catch (error) {
            console.error("Error fetching members", error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put(`/members/${editId}`, formData);
                alert("Member updated successfully!");
                setEditMode(false);
                setEditId(null);
            } else {
                await api.post('/members', formData);
                alert("Member registered successfully!");
            }
            setFormData({ name: '', email: '', phone: '' });
            fetchMembers();
        } catch (error) {
            console.error(editMode ? "Error updating member" : "Error adding member", error);
            alert("Operation failed! Check console for details. Error: " + error.message);
        }
    };

    const handleEdit = (member) => {
        setEditMode(true);
        setEditId(member.id);
        setFormData({
            name: member.name,
            email: member.email,
            phone: member.phone
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this member?")) {
            try {
                await api.delete(`/members/${id}`);
                fetchMembers();
            } catch (error) {
                console.error("Error deleting member", error);
            }
        }
    };

    const cancelEdit = () => {
        setEditMode(false);
        setEditId(null);
        setFormData({ name: '', email: '', phone: '' });
    };

    return (
        <div>
            <h2>Member Management</h2>
            <div className="card">
                <h3>{editMode ? 'Edit Member' : 'Register New Member'}</h3>
                <form onSubmit={handleSubmit}>
                    <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                    <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                    <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
                    <button type="submit">{editMode ? 'Update Member' : 'Register Member'}</button>
                    {editMode && <button type="button" onClick={cancelEdit} style={{ marginLeft: '10px', backgroundColor: '#e74c3c' }}>Cancel</button>}
                </form>
            </div>

            <h3>Members List</h3>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {members.map(member => (
                        <tr key={member.id}>
                            <td>{member.id}</td>
                            <td>{member.name}</td>
                            <td>{member.email}</td>
                            <td>{member.phone}</td>
                            <td>
                                <button onClick={() => handleEdit(member)} style={{ marginRight: '5px' }}>Edit</button>
                                <button onClick={() => handleDelete(member.id)} style={{ backgroundColor: '#e74c3c' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MemberList;
