import { useEffect, useState } from 'react'

const defaultForm = {
    name: '',
    role: 'Pilot',
    speed: 3,
    color: 'Red',
    hometown: '',
    catchphrase: '',
}

const roleOptions = ['Pilot', 'Engineer', 'Scout', 'Scientist']
const speedOptions = [1, 2, 3, 4, 5]
const colorOptions = ['Red', 'Blue', 'Green', 'Purple']

function ChoiceGroup({ label, options, selectedValue, onSelect }) {
    return (
        <div className="form-group">
            <label>{label}</label>
            <div className="choice-row">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        className={selectedValue === option ? 'choice-btn active' : 'choice-btn'}
                        onClick={() => onSelect(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    )
}

function getEditableFields(data = {}) {
    return {
        name: data.name ?? '',
        role: data.role ?? 'Pilot',
        speed: data.speed ?? 3,
        color: data.color ?? 'Red',
        hometown: data.hometown ?? '',
        catchphrase: data.catchphrase ?? '',
    }
}

export default function CrewmateForm({
    initialData = defaultForm,
    onSubmit,
    submitText = 'Save Crewmate',
    onDelete,
    isSaving = false,
}) {
    const [formData, setFormData] = useState(getEditableFields(initialData))

    useEffect(() => {
        setFormData(getEditableFields(initialData))
    }, [initialData])

    function updateField(field, value) {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        await onSubmit(formData)
    }

    return (
        <form className="card form-card" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Name</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Enter crewmate name"
                    required
                />
            </div>

            <ChoiceGroup
                label="Role"
                options={roleOptions}
                selectedValue={formData.role}
                onSelect={(value) => updateField('role', value)}
            />

            <ChoiceGroup
                label="Speed"
                options={speedOptions}
                selectedValue={formData.speed}
                onSelect={(value) => updateField('speed', value)}
            />

            <ChoiceGroup
                label="Color"
                options={colorOptions}
                selectedValue={formData.color}
                onSelect={(value) => updateField('color', value)}
            />

            <div className="form-group">
                <label>Hometown</label>
                <input
                    type="text"
                    value={formData.hometown}
                    onChange={(e) => updateField('hometown', e.target.value)}
                    placeholder="Mars / Moon Base / Earth..."
                />
            </div>

            <div className="form-group">
                <label>Catchphrase</label>
                <textarea
                    rows="3"
                    value={formData.catchphrase}
                    onChange={(e) => updateField('catchphrase', e.target.value)}
                    placeholder="Optional extra detail for the detail page"
                />
            </div>

            <div className="preview-box">
                <h3>Live Preview</h3>
                <p><strong>Name:</strong> {formData.name || 'Unnamed crewmate'}</p>
                <p><strong>Role:</strong> {formData.role}</p>
                <p><strong>Speed:</strong> {formData.speed}</p>
                <p><strong>Color:</strong> {formData.color}</p>
                <p><strong>Hometown:</strong> {formData.hometown || 'Unknown'}</p>
                <p><strong>Catchphrase:</strong> {formData.catchphrase || 'None yet'}</p>
            </div>

            <div className="button-row">
                <button className="primary-btn" type="submit" disabled={isSaving}>
                    {isSaving ? 'Saving...' : submitText}
                </button>

                {onDelete && (
                    <button
                        className="danger-btn"
                        type="button"
                        onClick={onDelete}
                    >
                        Delete Crewmate
                    </button>
                )}
            </div>
        </form>
    )
}