import GalleryClient from '@/components/GalleryClient';

const GalleryPage = async () => {
  return (
    <div className='max-w-5xl mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold mb-6'>📷 Галерея</h1>
      <GalleryClient />
    </div>
  );
};

export default GalleryPage;
