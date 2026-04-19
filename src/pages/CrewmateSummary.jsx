import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllCrewmates } from '../services/crewmates'

export default function CrewmateSummary() {
    const [crewmates, setCrewmates] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchCrewmates() {
            try {
                setLoading(true)
                setError('')
                const data = await getAllCrewmates()
                setCrewmates(data ?? [])
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchCrewmates()
    }, [])

    if (loading) return <p>Loading crewmates...</p>
    if (error) return <p className="error-text">{error}</p>

    return (
        <div>
            <h2>All Crewmates</h2>

            {crewmates.length === 0 ? (
                <div className="card">
                    <p>No crewmates yet. Create your first one!</p>
                    <Link className="primary-btn link-btn" to="/create">
                        Go to Create Page
                    </Link>
                </div>
            ) : (
                <div className="grid">
                    {crewmates.map((crewmate) => (
                        <div key={crewmate.id} className="card">
                            <Link to={`/crewmates/${crewmate.id}`} className="card-title-link">
                                <h3>{crewmate.name}</h3>
                            </Link>
                            <p><strong>Role:</strong> {crewmate.role}</p>
                            <p><strong>Speed:</strong> {crewmate.speed}</p>
                            <p><strong>Color:</strong> {crewmate.color}</p>

                            <div className="button-row">
                                <Link className="secondary-btn link-btn" to={`/crewmates/${crewmate.id}`}>
                                    View Details
                                </Link>
                                <Link className="primary-btn link-btn" to={`/crewmates/${crewmate.id}/edit`}>
                                    Edit
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}