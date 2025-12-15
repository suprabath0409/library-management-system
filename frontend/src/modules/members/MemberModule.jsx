import { Routes, Route } from 'react-router-dom';
import MemberList from './MemberList';

const MemberModule = () => {
    return (
        <Routes>
            <Route path="/" element={<MemberList />} />
        </Routes>
    );
};

export default MemberModule;
