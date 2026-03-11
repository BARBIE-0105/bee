import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getWorkouts, createWorkout, updateWorkout, deleteWorkout } from '../services/workoutService';
import WorkoutCard from '../components/WorkoutCard';
import WorkoutForm from '../components/WorkoutForm';

const CATEGORIES = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Cardio', 'Core', 'Full Body', 'Other'];

export default function Dashboard() {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setWorkouts(getWorkouts(user._id));
  }, [user._id]);

  const handleCreate = (formData) => {
    setFormLoading(true);
    try {
      const workout = createWorkout(user._id, formData);
      setWorkouts((prev) => [workout, ...prev]);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to create workout');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = (formData) => {
    setFormLoading(true);
    try {
      const updated = updateWorkout(editingWorkout._id, user._id, formData);
      setWorkouts((prev) => prev.map((w) => (w._id === updated._id ? updated : w)));
      setEditingWorkout(null);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to update workout');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this workout?')) return;
    deleteWorkout(id, user._id);
    setWorkouts((prev) => prev.filter((w) => w._id !== id));
  };

  const filteredWorkouts = workouts.filter((w) => {
    const matchesCategory = filterCategory === 'All' || w.category === filterCategory;
    const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
  const categoryCount = new Set(workouts.map((w) => w.category)).size;
  const isFormOpen = showForm || !!editingWorkout;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Hey, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-400 mt-0.5">Track and manage your workout sessions.</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingWorkout(null); }}
          className="btn-primary flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Log Workout
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="card text-center">
          <p className="text-3xl font-bold text-orange-400">{workouts.length}</p>
          <p className="text-sm text-gray-400 mt-1">Total Workouts</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-orange-400">{totalDuration}</p>
          <p className="text-sm text-gray-400 mt-1">Total Minutes</p>
        </div>
        <div className="card text-center col-span-2 sm:col-span-1">
          <p className="text-3xl font-bold text-orange-400">{categoryCount}</p>
          <p className="text-sm text-gray-400 mt-1">Categories</p>
        </div>
      </div>

      {/* Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                {editingWorkout ? 'Edit Workout' : 'Log New Workout'}
              </h2>
              <button
                onClick={() => { setShowForm(false); setEditingWorkout(null); }}
                className="text-gray-400 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <WorkoutForm
              initial={editingWorkout}
              onSubmit={editingWorkout ? handleUpdate : handleCreate}
              onCancel={() => { setShowForm(false); setEditingWorkout(null); }}
              loading={formLoading}
            />
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search workouts..."
          className="input-field sm:max-w-xs"
        />
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                filterCategory === cat
                  ? 'bg-orange-500 border-orange-500 text-white'
                  : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Workout Grid */}
      {filteredWorkouts.length === 0 ? (
        <div className="text-center py-20 card">
          <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-gray-300">
            {workouts.length === 0 ? 'No workouts yet' : 'No workouts match your filters'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {workouts.length === 0
              ? 'Click "Log Workout" to record your first session!'
              : 'Try adjusting your search or category filter.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWorkouts.map((workout) => (
            <WorkoutCard
              key={workout._id}
              workout={workout}
              onEdit={(w) => { setEditingWorkout(w); setShowForm(false); }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
