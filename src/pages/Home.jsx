import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div className="card">
            <h2>Welcome to Crewmate Creator</h2>
            <p>
                Build your own crew, manage their attributes, and learn React + Supabase CRUD.
            </p>

            <div className="button-row">
                <Link className="primary-btn link-btn" to="/create">
                    Create a Crewmate
                </Link>
                <Link className="secondary-btn link-btn" to="/crewmates">
                    View Summary
                </Link>
            </div>
        </div>
    )
}