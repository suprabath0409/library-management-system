import { Routes, Route } from 'react-router-dom';
import BookList from './BookList';

const BookModule = () => {
    return (
        <Routes>
            <Route path="/" element={<BookList />} />
        </Routes>
    );
};

export default BookModule;
