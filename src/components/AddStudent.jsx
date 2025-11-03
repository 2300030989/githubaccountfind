import { useState } from 'react';
import axios from 'axios';
import { UserPlus, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';


export default function AddStudent() {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    branch: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [submittedStudents, setSubmittedStudents] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/posts',
        formData
      );

      setSubmittedStudents((prev) => [...prev, formData]);
      setSuccess(true);
      setFormData({ id: '', name: '', branch: '' });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.message || 'Failed to submit student data');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Add New Student</h1>
          <p className="text-slate-600">Enter student details to add to the system</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-slate-800 p-3 rounded-lg">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Student Form</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="id" className="block text-sm font-medium text-slate-700 mb-2">
                  Student ID
                </label>
                <input
                  type="text"
                  id="id"
                  name="id"
                  value={formData.id}
                  onChange={handleChange}
                  required
                  placeholder="e.g., STU001"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Student Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="branch" className="block text-sm font-medium text-slate-700 mb-2">
                  Branch
                </label>
                <input
                  type="text"
                  id="branch"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Computer Science"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent shadow-sm transition-all duration-200"
                />
              </div>

              {success && (
                <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-green-700 font-medium">Student added successfully!</p>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    Add Student
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Submitted Students</h2>
            {submittedStudents.length === 0 ? (
              <div className="text-center py-12">
                <UserPlus className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No students added yet</p>
                <p className="text-slate-400 text-sm mt-2">Submit the form to see students here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {submittedStudents.map((student, index) => (
                  <div
                    key={index}
                    className="bg-slate-50 rounded-lg p-5 border border-slate-200 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-slate-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
                            {student.id}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800">{student.name}</h3>
                        <p className="text-slate-600 text-sm mt-1">{student.branch}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-slate-800 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">API Information</h3>
          <p className="text-slate-300 text-sm">
            This form uses JSONPlaceholder API (POST /posts) for demonstration purposes.
            In production, replace with your actual student management API endpoint.
          </p>
        </div>
      </div>
    </div>
  );
}
