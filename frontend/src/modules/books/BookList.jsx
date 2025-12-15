import { useState, useEffect } from 'react';
import api from '../../api/axios';

const BookList = () => {
    const [books, setBooks] = useState([]);
    const [formData, setFormData] = useState({ title: '', author: '', isbn: '', category: '', availableCopies: 0 });
    const [editMode, setEditMode] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await api.get('/books');
            setBooks(response.data);
        } catch (error) {
            console.error("Error fetching books", error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put(`/books/${editId}`, formData);
                alert("Book updated successfully!");
                setEditMode(false);
                setEditId(null);
            } else {
                await api.post('/books', formData);
                alert("Book added successfully!");
            }
            setFormData({ title: '', author: '', isbn: '', category: '', availableCopies: 0 });
            fetchBooks();
        } catch (error) {
            console.error(editMode ? "Error updating book" : "Error adding book", error);
            alert("Operation failed! Check console for details. Error: " + error.message);
        }
    };

    const handleEdit = (book) => {
        setEditMode(true);
        setEditId(book.id);
        setFormData({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            category: book.category,
            availableCopies: book.availableCopies
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this book?")) {
            try {
                await api.delete(`/books/${id}`);
                fetchBooks();
            } catch (error) {
                console.error("Error deleting book", error);
            }
        }
    };

    const cancelEdit = () => {
        setEditMode(false);
        setEditId(null);
        setFormData({ title: '', author: '', isbn: '', category: '', availableCopies: 0 });
    };

    return (
        <div>
            <h2>Book Management</h2>
            <div className="card">
                <h3>{editMode ? 'Edit Book' : 'Add New Book'}</h3>
                <form onSubmit={handleSubmit}>
                    <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
                    <input name="author" placeholder="Author" value={formData.author} onChange={handleChange} required />
                    <input name="isbn" placeholder="ISBN" value={formData.isbn} onChange={handleChange} required />
                    <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
                    <input type="number" name="availableCopies" placeholder="Copies" value={formData.availableCopies} onChange={handleChange} required />

                    <button type="submit">{editMode ? 'Update Book' : 'Add Book'}</button>
                    {editMode && <button type="button" onClick={cancelEdit} style={{ marginLeft: '10px', backgroundColor: '#e74c3c' }}>Cancel</button>}
                </form>
            </div>

            <h3>Inventory</h3>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>ISBN</th>
                        <th>Category</th>
                        <th>Copies</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map(book => (
                        <tr key={book.id}>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.isbn}</td>
                            <td>{book.category}</td>
                            <td>{book.availableCopies}</td>
                            <td>
                                <button onClick={() => handleEdit(book)} style={{ marginRight: '5px' }}>Edit</button>
                                <button onClick={() => handleDelete(book.id)} style={{ backgroundColor: '#e74c3c' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BookList;
