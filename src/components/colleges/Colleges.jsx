import { useState } from 'react';
import CollegeCard from './CollegeCard';
import SearchFilters from './SearchFilters';
import NoResults from './NoResults';
import { collegesData } from './CollegesData.js'; // keep your data in separate file

export default function Colleges() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState('All');

  const locations = [
    'Search by state',
    ...new Set(collegesData.map((c) => c.location.split(', ')[1])),
  ];
  const allCourses = collegesData.flatMap((c) => c.courses);
  const courses = ['Search by branch', ...new Set(allCourses)];

  const filteredColleges = collegesData.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation =
      selectedLocation === 'All' || college.location.includes(selectedLocation);
    const matchesCourse =
      selectedCourse === 'All' || college.courses.includes(selectedCourse);
    return matchesSearch && matchesLocation && matchesCourse;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Find Your Dream College
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Discover the perfect institution that matches your academic goals
            and career aspirations
          </p>
        </div>

        <SearchFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedCourse={selectedCourse}
          setSelectedCourse={setSelectedCourse}
          locations={locations}
          courses={courses}
        />

        {/* Results */}
        {filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        ) : (
          <NoResults
            resetFilters={() => {
              setSearchTerm('');
              setSelectedLocation('All');
              setSelectedCourse('All');
            }}
          />
        )}
      </div>
    </div>
  );
}
