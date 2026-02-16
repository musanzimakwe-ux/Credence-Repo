import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { BookOpen, Filter, Search, Loader2, X } from "lucide-react";
import { useState, useRef } from "react";
import { trpc } from "@/lib/trpc";

export default function Courses() {
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedField, setSelectedField] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [page, setPage] = useState(1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  // Filter courses based on all criteria
  const { data: allCourses = [], isLoading, error } = trpc.course.getByField.useQuery(
    selectedField === "all" ? "" : selectedField,
    { enabled: isAuthenticated }
  );
  
  // Apply additional filters locally
  const courses = allCourses.filter((course: any) => {
    // Search filter
    if (searchQuery && !course.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !course.description?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Category filter
    if (selectedCategory !== "all" && course.category?.toLowerCase() !== selectedCategory) {
      return false;
    }
    
    // Difficulty filter
    if (selectedDifficulty !== "all" && course.difficultyLevel?.toLowerCase() !== selectedDifficulty) {
      return false;
    }
    
    return true;
  });
  
  const { mutate: enrollCourse } = trpc.course.enroll.useMutation({
    onSuccess: () => {
      alert("Successfully enrolled in course!");
    },
    onError: (error) => {
      alert(`Enrollment failed: ${error.message}`);
    },
  });

  const fields = ["All", "Healthcare", "Finance", "Cybersecurity", "Aerospace", "Technology", "Business"];
  const categories = ["All", "Technical", "Business", "Healthcare", "Creative", "Professional Development"];
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced", "Expert"];
  
  // Generate autocomplete suggestions
  const suggestions = [
    "Machine Learning",
    "Data Science",
    "Cloud Computing",
    "Cybersecurity Fundamentals",
    "Healthcare Administration",
    "Financial Analysis",
    "Project Management",
    "Web Development",
    "Mobile App Development",
    "Blockchain Basics",
    "Artificial Intelligence",
    "Business Strategy",
  ].filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()) && searchQuery.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Discover Courses</h1>
          <p className="text-lg text-gray-600">Browse accredited mini-degrees and start learning today</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white border-b border-gray-200 py-6 sticky top-0 z-40">
        <div className="container">
          <div className="flex flex-col gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(e.target.value.length > 0);
                }}
                onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchQuery(suggestion);
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 border-b last:border-b-0 text-sm text-gray-700"
                    >
                      <Search className="w-4 h-4 inline mr-2 text-gray-400" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <select
                  value={selectedField}
                  onChange={(e) => setSelectedField(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Fields</option>
                  {fields.slice(1).map((field) => (
                    <option key={field} value={field.toLowerCase()}>
                      {field}
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map((cat) => (
                  <option key={cat} value={cat.toLowerCase()}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Levels</option>
                {difficulties.slice(1).map((diff) => (
                  <option key={diff} value={diff.toLowerCase()}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="container py-12">
        {isLoading ? (
          <div className="flex justify-center items-center h-96">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center text-red-600">
            <p>Error loading courses. Please try again.</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center text-gray-600">
            <p>No courses found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div>
            <p className="text-sm text-gray-600 mb-6">
              Showing {courses.length} course{courses.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course: any) => (
                <div key={course.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-40 bg-gradient-to-br from-blue-500 to-teal-500" />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-600 font-medium">{course.field}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{course.description?.substring(0, 100)}...</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {course.category && (
                        <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                          {course.category}
                        </span>
                      )}
                      {course.difficultyLevel && (
                        <span className={`inline-block px-2 py-1 text-xs rounded ${
                          course.difficultyLevel === "Beginner" ? "bg-green-100 text-green-700" :
                          course.difficultyLevel === "Intermediate" ? "bg-yellow-100 text-yellow-700" :
                          course.difficultyLevel === "Advanced" ? "bg-orange-100 text-orange-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {course.difficultyLevel}
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-gray-500">{course.duration} months • {course.totalHours || 120} hours</span>
                      <span className="text-lg font-bold text-blue-600">${course.price}</span>
                    </div>
                    <div className="mb-3 text-xs text-gray-500">
                      Vetting Score: {course.aiVettingScore || 85}% | Status: {course.accreditationStatus || "Pending"}
                    </div>
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={() => enrollCourse({ courseId: course.id, paymentMethod: "usd" })}
                    >
                      Enroll Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
