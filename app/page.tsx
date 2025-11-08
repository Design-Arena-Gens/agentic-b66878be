'use client';

import { useState } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const generateCollage = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
      });
      const data = await response.json();
      setImageUrl(data.imageUrl);
    } catch (error) {
      console.error('Error generating collage:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-stone-100 to-amber-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-amber-900">
          Cinematic Portrait Collage
        </h1>
        <p className="text-center text-amber-800 mb-8">
          Three-panel film-style portrait in 9:16 aspect ratio
        </p>

        <div className="flex justify-center mb-8">
          <button
            onClick={generateCollage}
            disabled={loading}
            className="bg-amber-700 hover:bg-amber-800 disabled:bg-amber-400 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            {loading ? 'Generating...' : 'Generate Collage'}
          </button>
        </div>

        {imageUrl && (
          <div className="flex justify-center">
            <div className="relative max-w-2xl w-full">
              <img
                src={imageUrl}
                alt="Three-panel cinematic portrait collage"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
          </div>
        )}

        {!imageUrl && !loading && (
          <div className="text-center text-amber-700 mt-12">
            <p className="mb-4">Click the button to generate a three-panel collage featuring:</p>
            <ul className="text-left max-w-2xl mx-auto space-y-2">
              <li>• Top: Close-up portrait with flowing veil against Greek temple columns</li>
              <li>• Middle: Full-body rear view at Luxor temple in golden desert sunset</li>
              <li>• Bottom: Intimate facial close-up with soft lighting and stone walls</li>
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
