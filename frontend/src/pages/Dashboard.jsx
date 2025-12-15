import { Link } from 'react-router-dom';

const Dashboard = () => {
    return (
        <div>
            <h1>Library Dashboard</h1>
            <div className="dashboard-grid">
                <div className="card">
                    <h2>📚 Books</h2>
                    <p>Manage inventory, add new books, and check availability.</p>
                    <Link to="/books"><button>Go to Books</button></Link>
                </div>
                <div className="card">
                    <h2>👤 Members</h2>
                    <p>Register new members and view member details.</p>
                    <Link to="/members"><button>Go to Members</button></Link>
                </div>
                <div className="card">
                    <h2>📝 Issues</h2>
                    <p>Issue books to members and process returns.</p>
                    <Link to="/issues"><button>Go to Issues</button></Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
