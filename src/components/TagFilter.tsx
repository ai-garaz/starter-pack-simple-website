import React, { useState } from "react";

interface TagFilterProps {
  tags: string[];
  onTagsChange: (selectedTags: string[]) => void;
}

const TagFilter: React.FC<TagFilterProps> = ({ tags, onTagsChange }) => {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    const newSelectedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];

    setSelectedTags(newSelectedTags);
    onTagsChange(newSelectedTags);
  };

  const clearAllTags = () => {
    setSelectedTags([]);
    onTagsChange([]);
  };

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`px-3 py-1 rounded-full text-sm border transition-colors ${
              selectedTags.includes(tag)
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {selectedTags.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            Filtered by: {selectedTags.join(", ")}
          </span>
          <button
            onClick={clearAllTags}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

export default TagFilter;
