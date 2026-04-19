import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CrewmateForm from '../components/CrewmateForm'
import {
    deleteCrewmate,
    getCrewmateById,
    updateCrewmate,
} from '../services/crewmates'

export default function EditCrewmate() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [crewmate, setCrewmate] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchCrewmate() {
            try {
                setLoading(true)
                setError('')
                const data = await getCrewmateById(id)
                setCrewmate(data)
            } catch (err) {
                setError(err.message || 'Failed to load crewmate.')
            } finally {
                setLoading(false)
            }
        }

        fetchCrewmate()
    }, [id])

    async function handleUpdate(formData) {
        try {
            setIsSaving(true)
            setError('')

            // formData 里现在本来就只有可编辑字段，这里再显式整理一次更安全
            const editableData = {
                name: formData.name,
                role: formData.role,
                speed: formData.speed,
                color: formData.color,
                hometown: formData.hometown,
                catchphrase: formData.catchphrase,
            }

            await updateCrewmate(id, editableData)
            navigate('/crewmates')
        } catch (err) {
            setError(err.message || 'Failed to update crewmate.')
        } finally {
            setIsSaving(false)
        }
    }

    async function handleDelete() {
        const confirmed = window.confirm('Are you sure you want to delete this crewmate?')
        if (!confirmed) return

        try {
            setError('')
            await deleteCrewmate(id)
            navigate('/crewmates')
        } catch (err) {
            setError(err.message || 'Failed to delete crewmate.')
        }
    }

    if (loading) return <p>Loading edit form...</p>
    if (error) return <p className="error-text">{error}</p>
    if (!crewmate) return <p>Crewmate not found.</p>

    return (
        <div>
            <h2>Edit Crewmate</h2>
            <CrewmateForm
                initialData={crewmate}
                onSubmit={handleUpdate}
                submitText="Update Crewmate"
                onDelete={handleDelete}
                isSaving={isSaving}
            />
        </div>
    )
}