import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCrewmateById } from '../services/crewmates'

export default function CrewmateDetail() {
    const { id } = useParams()
    const [crewmate, setCrewmate] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchCrewmate() {
            try {
                setLoading(true)
                setError('')
                const data = await getCrewmateById(id)
                setCrewmate(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchCrewmate()
    }, [id])

    if (loading) return <p>Loading crewmate details...</p>
    if (error) return <p className="error-text">{error}</p>
    if (!crewmate) return <p>Crewmate not found.</p>

    return (
        <div className="card">
            <h2>{crewmate.name}</h2>
            <p><strong>ID:</strong> {crewmate.id}</p>
            <p><strong>Role:</strong> {crewmate.role}</p>
            <p><strong>Speed:</strong> {crewmate.speed}</p>
            <p><strong>Color:</strong> {crewmate.color}</p>
            <p><strong>Hometown:</strong> {crewmate.hometown || 'Unknown'}</p>
            <p><strong>Catchphrase:</strong> {crewmate.catchphrase || 'None yet'}</p>
            <p><strong>Created:</strong> {new Date(crewmate.created_at).toLocaleString()}</p>

            <div className="button-row">
                <Link className="secondary-btn link-btn" to="/crewmates">
                    Back to Summary
                </Link>
                <Link className="primary-btn link-btn" to={`/crewmates/${crewmate.id}/edit`}>
                    Edit This Crewmate
                </Link>
            </div>
        </div>
    )
}