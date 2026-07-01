import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createListing } from '../api/listings';
import Alert from '../components/Alert';

const propertyTypes = ['APARTMENT', 'HOUSE', 'CONDO', 'VILLA', 'CABIN', 'TREEHOUSE', 'BOAT'];
const commonAmenities = ['Wifi', 'Kitchen', 'Parking', 'AC', 'Heating', 'Washer', 'Dryer', 'TV', 'Pool', 'Hot tub', 'Gym', 'Fireplace', 'Balcony', 'Garden'];

export default function CreateListing() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', city: '', state: '', country: '',
    pricePerNight: '', maxGuests: 1, bedrooms: 1, beds: 1, bathrooms: 1,
    images: '', propertyType: 'APARTMENT', latitude: '0', longitude: '0',
    amenities: [] as string[],
  });

  const updateField = (field: string, value: any) => setForm((prev) => ({ ...prev, [field]: value }));

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        location: { city: form.city, state: form.state, country: form.country },
        pricePerNight: parseFloat(form.pricePerNight),
        images: form.images ? form.images.split(',').map((s) => s.trim()) : [],
        maxGuests: form.maxGuests,
        bedrooms: form.bedrooms,
        beds: form.beds,
        bathrooms: form.bathrooms,
        amenities: form.amenities,
        propertyType: form.propertyType,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
      };
      await createListing(payload);
      navigate('/my-listings');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Alert message={error} type="error" onClose={() => setError('')} />
      <h1 className="text-2xl font-bold mb-6">Create your listing</h1>

      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className={`flex-1 h-1 rounded-full ${step >= s ? 'bg-airbnb' : 'bg-gray-200'}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Basic info</h2>
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => updateField('title', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
          <textarea placeholder="Description" value={form.description} onChange={(e) => updateField('description', e.target.value)} rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb resize-none" />
          <input type="text" placeholder="Images URLs (comma separated)" value={form.images} onChange={(e) => updateField('images', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
          <button onClick={() => setStep(2)} className="bg-airbnb hover:bg-airbnb-dark text-white font-semibold px-8 py-3 rounded-xl transition-colors">
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Location</h2>
          <div className="grid grid-cols-3 gap-3">
            <input type="text" placeholder="City" value={form.city} onChange={(e) => updateField('city', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            <input type="text" placeholder="State" value={form.state} onChange={(e) => updateField('state', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            <input type="text" placeholder="Country" value={form.country} onChange={(e) => updateField('country', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input type="number" step="any" placeholder="Latitude" value={form.latitude} onChange={(e) => updateField('latitude', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            <input type="number" step="any" placeholder="Longitude" value={form.longitude} onChange={(e) => updateField('longitude', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="border border-gray-300 font-semibold px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors">Back</button>
            <button onClick={() => setStep(3)} className="bg-airbnb hover:bg-airbnb-dark text-white font-semibold px-8 py-3 rounded-xl transition-colors">Next</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Details & pricing</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Price per night ($)</label>
              <input type="number" placeholder="Price" value={form.pricePerNight} onChange={(e) => updateField('pricePerNight', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Property type</label>
              <select value={form.propertyType} onChange={(e) => updateField('propertyType', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb">
                {propertyTypes.map((pt) => (
                  <option key={pt} value={pt}>{pt.charAt(0) + pt.slice(1).toLowerCase()}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Max guests</label>
              <input type="number" min="1" value={form.maxGuests} onChange={(e) => updateField('maxGuests', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Bedrooms</label>
              <input type="number" min="0" value={form.bedrooms} onChange={(e) => updateField('bedrooms', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Beds</label>
              <input type="number" min="0" value={form.beds} onChange={(e) => updateField('beds', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Bathrooms</label>
              <input type="number" min="0" step="0.5" value={form.bathrooms} onChange={(e) => updateField('bathrooms', parseFloat(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-airbnb" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="border border-gray-300 font-semibold px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors">Back</button>
            <button onClick={() => setStep(4)} className="bg-airbnb hover:bg-airbnb-dark text-white font-semibold px-8 py-3 rounded-xl transition-colors">Next</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {commonAmenities.map((amenity) => (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`px-4 py-2 rounded-xl border text-sm transition-colors ${
                  form.amenities.includes(amenity) ? 'bg-airbnb text-white border-airbnb' : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={() => setStep(3)} className="border border-gray-300 font-semibold px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors">Back</button>
            <button onClick={handleSubmit} disabled={loading}
              className="bg-airbnb hover:bg-airbnb-dark text-white font-semibold px-8 py-3 rounded-xl transition-colors disabled:opacity-50">
              {loading ? 'Creating...' : 'Create listing'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
