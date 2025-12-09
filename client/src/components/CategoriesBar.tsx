export default function CategoriesBar() {
  const categories = [
    "Energize",
    "Feel Good",
    "Sad",
    "Romance",
    "Party",
    "Lo-fi",
    "Focus",
    "Study",
    "Sleep",
    "Workout",
    "Relax",
  ];

  return (
    <div className="h-6 w-full my-2 flex overflow-x-scroll  gap-2 no-scrollbar">
      {categories.map((category) => {
        return (
          <div className="h-full min-w-max px-3 bg-white/20 rounded-full text-xs flex items-center justify-center">
            {category}
          </div>
        );
      })}
    </div>
  );
}
