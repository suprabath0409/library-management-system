import { Routes, Route } from 'react-router-dom';
import IssueList from './IssueList';

const IssueModule = () => {
    return (
        <Routes>
            <Route path="/" element={<IssueList />} />
        </Routes>
    );
};

export default IssueModule;
