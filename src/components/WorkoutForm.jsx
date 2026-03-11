import { useState, useEffect } from 'react';

const CATEGORIES = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Cardio', 'Core', 'Full Body', 'Other'];

const emptyExercise = { name: '', sets: '', reps: '', weight: '', unit: 'kg' };

export default function WorkoutForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    name: '',
    category: 'Chest',
    duration: '',
    exercises: [],
    notes: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        category: initial.category || 'Chest',
        duration: initial.duration || '',
        exercises: initial.exercises || [],
        notes: initial.notes || '',
        date: initial.date ? new Date(initial.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      });
    }
  }, [initial]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addExercise = () => setForm({ ...form, exercises: [...form.exercises, { ...emptyExercise }] });

  const removeExercise = (index) =>
    setForm({ ...form, exercises: form.exercises.filter((_, i) => i !== index) });

  const updateExercise = (index, field, value) => {
    const updated = form.exercises.map((ex, i) =>
      i === index ? { ...ex, [field]: value } : ex
    );
    setForm({ ...form, exercises: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      duration: Number(form.duration),
      exercises: form.exercises
        .filter((ex) => ex.name.trim())
        .map((ex) => ({
          ...ex,
          sets: ex.sets ? Number(ex.sets) : undefined,
          reps: ex.reps ? Number(ex.reps) : undefined,
          weight: ex.weight ? Number(ex.weight) : undefined,
        })),
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Workout Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g. Push Day A"
            required
          />
        </div>
        <div>
          <label className="label">Category *</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="input-field"
            required
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Duration (minutes) *</label>
          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g. 60"
            min="1"
            required
          />
        </div>
        <div>
          <label className="label">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      {/* Exercises */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="label mb-0">Exercises</label>
          <button type="button" onClick={addExercise} className="text-sm text-orange-400 hover:text-orange-300 font-medium flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Exercise
          </button>
        </div>

        {form.exercises.length === 0 && (
          <p className="text-sm text-gray-600 text-center py-4 border border-dashed border-gray-800 rounded-lg">
            No exercises added yet. Click "Add Exercise" to start.
          </p>
        )}

        <div className="space-y-3">
          {form.exercises.map((ex, i) => (
            <div key={i} className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={ex.name}
                  onChange={(e) => updateExercise(i, 'name', e.target.value)}
                  className="input-field flex-1 py-1.5"
                  placeholder="Exercise name (e.g. Bench Press)"
                />
                <button type="button" onClick={() => removeExercise(i)} className="text-red-400 hover:text-red-300 p-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-xs text-gray-500 mb-0.5 block">Sets</label>
                  <input
                    type="number"
                    value={ex.sets}
                    onChange={(e) => updateExercise(i, 'sets', e.target.value)}
                    className="input-field py-1.5 text-sm"
                    placeholder="4"
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-0.5 block">Reps</label>
                  <input
                    type="number"
                    value={ex.reps}
                    onChange={(e) => updateExercise(i, 'reps', e.target.value)}
                    className="input-field py-1.5 text-sm"
                    placeholder="10"
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-0.5 block">Weight</label>
                  <input
                    type="number"
                    value={ex.weight}
                    onChange={(e) => updateExercise(i, 'weight', e.target.value)}
                    className="input-field py-1.5 text-sm"
                    placeholder="80"
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-0.5 block">Unit</label>
                  <select
                    value={ex.unit}
                    onChange={(e) => updateExercise(i, 'unit', e.target.value)}
                    className="input-field py-1.5 text-sm"
                  >
                    <option value="kg">kg</option>
                    <option value="lbs">lbs</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          className="input-field resize-none"
          rows={3}
          placeholder="How did it go? Any PRs today?"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? 'Saving...' : initial ? 'Update Workout' : 'Log Workout'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary px-6">
          Cancel
        </button>
      </div>
    </form>
  );
}
