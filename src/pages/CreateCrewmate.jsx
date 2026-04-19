import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CrewmateForm from '../components/CrewmateForm'
import { createCrewmate } from '../services/crewmates'

export default function CreateCrewmate() {
    const navigate = useNavigate()
    const [isSaving, setIsSaving] = useState(false)
    const [error, setError] = useState('')

    async function handleCreate(formData) {
        try {
            setIsSaving(true)
            setError('')
            const created = await createCrewmate(formData)
            navigate(`/crewmates/${created.id}`)
        } catch (err) {
            setError(err.message)
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div>
            <h2>Create a New Crewmate</h2>
            {error && <p className="error-text">{error}</p>}
            <CrewmateForm
                onSubmit={handleCreate}
                submitText="Create Crewmate"
                isSaving={isSaving}
            />
        </div>
    )
}