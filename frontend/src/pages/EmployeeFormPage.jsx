import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, UserPlus, Check } from 'lucide-react';
import api from '../api/client';
import { useToast } from '../context/ToastContext';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  dob: '',
  gender: 'Male',
  address: '',
  country: '',
  city: '',
  otherCity: '',
  skills: [],
};

export default function EmployeeFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState(INITIAL_FORM);
  const [meta, setMeta] = useState({ countries: [], citiesByCountry: {}, skills: [] });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const metaRes = await api.get('/employees/meta/options');
        setMeta(metaRes.data);

        if (isEdit) {
          const empRes = await api.get(`/employees/${id}`);
          const emp = empRes.data.data;
          setForm({
            firstName: emp.firstName || '',
            lastName: emp.lastName || '',
            email: emp.email || '',
            mobile: emp.mobile || '',
            dob: emp.dob || '',
            gender: emp.gender || 'Male',
            address: emp.address || '',
            country: emp.country || '',
            city: emp.city || '',
            otherCity: emp.otherCity || '',
            skills: Array.isArray(emp.skills) ? emp.skills : [],
          });
        }
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to load form data', 'error');
        if (isEdit) navigate('/employees/search');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, isEdit, navigate, showToast]);

  const availableCities = form.country ? meta.citiesByCountry[form.country] || [] : [];

  const handleChange = (field, value) => {
    setForm((prev) => {
      if (field === 'country') {
        return { ...prev, country: value, city: '', otherCity: '' };
      }
      if (field === 'city' && value !== 'Other') {
        return { ...prev, city: value, otherCity: '' };
      }
      return { ...prev, [field]: value };
    });
  };

  const toggleSkill = (skill) => {
    setForm((prev) => {
      const exists = prev.skills.includes(skill);
      return {
        ...prev,
        skills: exists ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.city === 'Other' && !form.otherCity.trim()) {
      setError('Please enter your city name when "Other City" is selected.');
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit) {
        await api.put(`/employees/${id}`, form);
        showToast('Employee updated successfully!');
      } else {
        await api.post('/employees', form);
        showToast('Employee created successfully!');
      }
      navigate('/employees/search');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save employee.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-slate-500">Loading employee form...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isEdit ? `Edit Employee #${id}` : 'Create Employee'}
          </h2>
          <p className="text-sm text-slate-500">
            {isEdit
              ? 'Update the employee details below and save your changes.'
              : 'Add a new employee record with dependent Country/City selection and multi-skill tagging.'}
          </p>
        </div>
        <Link
          to="/employees/search"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to List
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6"
      >
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
            {error}
          </div>
        )}

        {/* Basic Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              First Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              placeholder="First Name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Last Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              placeholder="Last Name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="employee@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Mobile Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={form.mobile}
              onChange={(e) => handleChange('mobile', e.target.value)}
              placeholder="9876543210"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date of Birth</label>
            <input
              type="date"
              value={form.dob}
              onChange={(e) => handleChange('dob', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
            <div className="flex items-center gap-4 pt-1">
              {['Male', 'Female', 'Other'].map((g) => (
                <label key={g} className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Address</label>
          <textarea
            rows={3}
            value={form.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="Enter full street address..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 resize-y"
          />
        </div>

        {/* Country & City Dependent Dropdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Country</label>
            <select
              value={form.country}
              onChange={(e) => handleChange('country', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            >
              <option value="">-- Select Country --</option>
              {meta.countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">City</label>
            <select
              value={form.city}
              disabled={!form.country}
              onChange={(e) => handleChange('city', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            >
              <option value="">
                {form.country ? '-- Select City --' : 'Select country first'}
              </option>
              {availableCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
              {form.country && <option value="Other">Other City</option>}
            </select>
          </div>

          {form.city === 'Other' && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Other City <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.otherCity}
                onChange={(e) => handleChange('otherCity', e.target.value)}
                placeholder="Type your city name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
              />
            </div>
          )}
        </div>

        {/* Skills Multi-Select Checkboxes */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2.5">Skills</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {meta.skills.map((skill) => {
              const checked = form.skills.includes(skill);
              return (
                <label
                  key={skill}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all select-none ${
                    checked
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-800 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSkill(skill)}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                      checked
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className="text-sm font-medium">{skill}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => navigate('/employees/search')}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 shadow-md shadow-indigo-600/20 transition-all"
          >
            {isEdit ? <Save className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            <span>{submitting ? 'Saving...' : isEdit ? 'Update Employee' : 'Save Employee'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

