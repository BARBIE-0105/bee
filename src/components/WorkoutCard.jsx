const CATEGORY_COLORS = {
  Chest: 'bg-red-500/10 text-red-400 border-red-500/20',
  Back: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Legs: 'bg-green-500/10 text-green-400 border-green-500/20',
  Shoulders: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Arms: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Cardio: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  Core: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  'Full Body': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Other: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

export default function WorkoutCard({ workout, onEdit, onDelete }) {
  const categoryStyle = CATEGORY_COLORS[workout.category] || CATEGORY_COLORS.Other;
  const formattedDate = new Date(workout.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="card hover:border-gray-700 transition-colors group">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white truncate group-hover:text-orange-400 transition-colors">
            {workout.name}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">{formattedDate}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0 ${categoryStyle}`}>
          {workout.category}
        </span>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {workout.duration} min
        </span>
        {workout.exercises?.length > 0 && (
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {workout.exercises.length} exercise{workout.exercises.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {workout.exercises?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {workout.exercises.slice(0, 3).map((ex, i) => (
            <span key={i} className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded-md">
              {ex.name}
            </span>
          ))}
          {workout.exercises.length > 3 && (
            <span className="text-xs bg-gray-800 text-gray-500 px-2 py-0.5 rounded-md">
              +{workout.exercises.length - 3} more
            </span>
          )}
        </div>
      )}

      {workout.notes && (
        <p className="text-sm text-gray-500 italic mb-4 line-clamp-2">"{workout.notes}"</p>
      )}

      <div className="flex gap-2 pt-2 border-t border-gray-800">
        <button onClick={() => onEdit(workout)} className="btn-secondary text-sm flex-1 py-1.5">
          Edit
        </button>
        <button onClick={() => onDelete(workout._id)} className="btn-danger text-sm px-4 py-1.5">
          Delete
        </button>
      </div>
    </div>
  );
}
